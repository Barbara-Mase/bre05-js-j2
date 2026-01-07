function add (nombre1, nombre2) {
    let addition = nombre1 + nombre2;
    return addition;
}

function sub (nombre1, nombre2) {
    let soustraction = nombre1 - nombre2;
    return soustraction;
}

function mult (nombre1, nombre2) {
    let multiplication = nombre1 * nombre2; 
    return multiplication;
}

function div (nombre1, nombre2) {
    let division = nombre1 / nombre2;
    return division;
}

function mod (nombre, modulo = 2) {
    let reste = nombre % modulo;
    return reste;
}

console.log(add(21, 21)); // doit afficher 42
console.log(sub(63, 21)); // doit afficher 42
console.log(mult(21, 2)); // doit afficher 42
console.log(div(84, 2)); // doit afficher 42
console.log(mod(42, 2)); // doit afficher 0


function askUserOperation() {
        let operation = window.prompt("Choisissez l'operation que vous voulez effectuer :");
        return operation;
}

//askUserOperation()

function askUserFirstNumber() {
    let nombre1 = parseInt(window.prompt("Choisissez le premier nombre :"));
    return nombre1;
}

//askUserFirstNumber()

function askUserSecondNumber() {
    let nombre2 = parseInt(window.prompt("Choisissez le second nombre :"));
    return nombre2;
}

//askUserSecondNumber()

function calculator () {
    let operation = askUserOperation();
    let nombre1 = askUserFirstNumber();
    let nombre2 = askUserSecondNumber();
    switch (operation) {
        case '+':
            console.log(add(nombre1, nombre2));
            break;
        case '-':
            console.log(sub(nombre1, nombre2));
            break;
        case '*':
            console.log(mult(nombre1, nombre2));
            break;
        case '/':
            console.log(div(nombre1, nombre2));
            break;
        case '%':
            console.log(mod(nombre1, 2));
        default:
    }
}

calculator()


