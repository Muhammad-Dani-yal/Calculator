var valueA = Number(prompt("Enter The First Value"));
var valueB = Number(prompt("Enter The Second Value"));
var operator = prompt("Enter The Operator");

function calculate() {
    if (operator == "+") {
        alert(valueA + valueB);
    } 
    else if (operator == "-") {
        alert(valueA - valueB);
    } 
    else if (operator == "*") {
        alert(valueA * valueB);
    } 
    else if (operator == "/") {
        alert(valueA / valueB);
    } 
    else {
        alert("Invalid Operator");
    }
}

calculate();