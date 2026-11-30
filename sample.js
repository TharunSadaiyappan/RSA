function varExample() {
var x = 1;
if (true) {
var x = 2;
console. log(x);
}
console. log(x);

}

varExample()

console.log("XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXxx"); // ReferenceError: x is not defined
function varExample2() {
let x = 1;

if (true) {
let x = 2;
y =3;

console. log(x); //2
}   
console.log(y)//3
console.log(x); // 1

}
varExample2()
