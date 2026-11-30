import { test, expect } from '@playwright/test';
import ExcelJS from 'exceljs';
import path from 'path';
import fs from 'fs';

const EXCEL_PATH = "C:\\Users\\LA CONFIANZA\\Downloads\\invite-members (2).xlsx";

// Progress file: stores successfully invited emails
const PROGRESS_FILE = path.join(
    process.cwd(),
    'test-data',
    'invited-emails.json'
);
    
function loadInvitedEmails() {
    if (!fs.existsSync(PROGRESS_FILE)) {
        return new Set();
    }

    try {
        const data = JSON.parse(
            fs.readFileSync(PROGRESS_FILE, 'utf-8')
        );

        return new Set(data.map(e => e.toLowerCase()));
    } catch (err) {
        console.warn(
            'Could not read progress file, starting fresh:',
            err.message
        );

        return new Set();
    }
}

function saveInvitedEmail(invitedSet, email) {
    invitedSet.add(email.toLowerCase());

    fs.mkdirSync(path.dirname(PROGRESS_FILE), {
        recursive: true
    });

    fs.writeFileSync(
        PROGRESS_FILE,
        JSON.stringify([...invitedSet], null, 2),
        'utf-8'
    );
}

async function readExcelData() {
    const workbook = new ExcelJS.Workbook();

    await workbook.xlsx.readFile(EXCEL_PATH);

    const worksheet = workbook.getWorksheet('Sheet1');

    if (!worksheet) {
        throw new Error('Sheet1 worksheet not found');
    }

    // Find Email column using header
    const headerRow = worksheet.getRow(1);
    let emailColumn = 0;

    headerRow.eachCell((cell, colNumber) => {
        if (
            String(cell.text).trim().toLowerCase() === 'email'
        ) {
            emailColumn = colNumber;
        }
    });

    if (!emailColumn) {
        throw new Error('Email column not found in Excel sheet');
    }

    const emails = [];

    // Read email values
    for (
        let rowNumber = 2;
        rowNumber <= worksheet.rowCount;
        rowNumber++
    ) {
        const email = worksheet
            .getRow(rowNumber)
            .getCell(emailColumn)
            .text.trim();

        if (email) {
            emails.push(email);
        }
    }

    console.log('Emails read from Excel:', emails);

    if (emails.length === 0) {
        throw new Error('No email addresses found in Excel');
    }

    return emails;
}

test('Invite members using Excel data', async ({ page }) => {

    test.setTimeout(0);

    // Read Excel data
    const emails = await readExcelData();

    // Load previously successful invitations
    const invited = loadInvitedEmails();

    const pending = emails.filter(
        email => !invited.has(email.toLowerCase())
    );
      
    console.log(
        `Already invited: ${emails.length - pending.length}, pending: ${pending.length}`
    );

    if (pending.length === 0) {
        console.log('All emails already invited. Nothing to do.');
        return;
    }

    // Login
    await page.goto('https://dev.unocx.in/login');

    await page.getByRole('textbox', {
        name: 'Work email'
    }).fill('tharun@laconfianzatech.com');

    // Use an environment variable for your password
    await page.getByRole('textbox', {
        name: 'Password'
    }).fill("Roopan@Prime1");

    await page.getByRole('button', {
        name: 'Sign in'
    }).click();

    // Navigate to Team & Roles
    await page.getByRole('button', {
        name: 'Settings'
    }).click();

    await page.getByRole('button', {
        name: 'Team & roles'
    }).click();

    // Invite each pending email
    for (const email of pending) {

        console.log(`Inviting Excel email: ${email}`);

        try {
            await page.getByRole('button', {
                name: 'Invite member'
            }).click();

            const emailTextbox = page.getByRole('textbox', {
                name: 'e.g. sarah@store.com, raj@'
            });

            await expect(emailTextbox).toBeVisible({
                timeout: 15000
            });

            await emailTextbox.fill(email);

            // Submit invitation
            await page.getByRole('button', {
                name: 'Send invitation'
            }).click();

            const doneButton = page.getByRole('button', {
                name: 'Done',
                exact: true
            });

            const failureMessage = page.getByText(
                /already an active member|invitation failed|failed to invite|unable to invite|already exists/i
            );

            // Wait for success or failure message
            await expect(
                doneButton.or(failureMessage).first()
            ).toBeVisible({
                timeout: 30000
            });

            // FAILURE SCENARIO
            if (
                await failureMessage.isVisible().catch(() => false)
            ) {

                console.log(
                    `Invitation failed for: ${email}`
                );

                const cancelButton = page.getByRole('button', {
                    name: 'Cancel',
                    exact: true
                });

                await expect(cancelButton).toBeVisible({
                    timeout: 10000
                });

                await cancelButton.click();

                console.log(
                    `Skipped failed invitation: ${email}`
                );

                continue;
            }

            // SUCCESS SCENARIO
            await expect(doneButton).toBeVisible();

            saveInvitedEmail(invited, email);

            console.log(
                `Invitation successfully submitted and saved: ${email}`
            );

            await doneButton.click();

            // Short wait before next invitation
            await page.waitForTimeout(2000);

        } catch (error) {

            console.error(
                `Error processing ${email}:`,
                error.message
            );

            // Do not save failed emails.
            // Attempt to close the invitation dialog before continuing.
            const cancelButton = page.getByRole('button', {
                name: 'Cancel',
                exact: true
            });

            if (await cancelButton.isVisible().catch(() => false)) {
                await cancelButton.click();
            }

            continue;
        }
    }

    console.log('All Excel email invitations processed.');

});
