let equation = ""
function getvalue(value) {
    equation += value
    document.getElementById('inputbox').value = equation
    console.log(equation)
}

function percentage() {
    equation = equation / 100;
    document.getElementById("inputbox").value = equation;
}

function cleardisplay() {
    equation = ""
    document.getElementById('inputbox').value = equation
}

function calculate(value) {
    equation = eval(equation)
    document.getElementById('inputbox').value = equation
}

function deldisplay() {
    equation = equation.toString().slice(0, - 1)
    document.getElementById('inputbox').value = equation
}