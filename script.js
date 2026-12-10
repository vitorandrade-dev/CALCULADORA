function sum() {

let num1=Number(document.getElementById("numberA").value);
let num2=Number(document.getElementById("numberB").value);

let resultado= num1 + num2
document.getElementById("Result").innerHTML= resultado;
}

function subtraction() {
    let num1= Number(document.getElementById("numberA").value);
    let num2= Number(document.getElementById("numberB").value);

    let resultado= num1 - num2
    document.getElementById("Result").innerHTML=resultado;
}

function multiplication() {

    let num1=Number(document.getElementById("numberA").value);
    let num2= Number(document.getElementById("numberB").value);

    let resultado= num1 * num2
    document.getElementById("Result").innerHTML=resultado;
}

function divide() {
    let num1=Number(document.getElementById("numberA").value);
    let num2=Number(document.getElementById("numberB").value);

    let resultado= num1 / num2
    document.getElementById("Result").innerHTML=resultado;
}