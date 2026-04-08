function add(a,b){
    return a+ b;
};
function subtract(a, b){
    return a-b;
};
function divide(a, b){
    return a/b;

};
function multiply(a, b){
    return a*b;
};


let firstNumber= "";
let operator="";
let secondNumber= "" ;

function operate(operator, numberOne, numberTwo){

    numberOne= Number(numberOne);
    numberTwo= Number(numberTwo);
    if(operator==="+"){
   return add(numberOne,numberTwo);
    }else if(operator==="-"){
        return subtract(numberOne, numberTwo);
    }else if(operator==="*"){
        return multiply(numberOne, numberTwo);
    }else if(operator==="/"){
        return divide(numberOne,numberTwo);
    }

}

let buttons = document.querySelectorAll(".digit");
let display= document.querySelector(".display");




let operatorButtons= document.querySelectorAll(".operator");
operatorButtons.forEach(element=>{
    element.addEventListener("click",(e)=>{
        if (firstNumber === "") {
    display.textContent = "0";
    return; // stop here, don't set operator
}
if (firstNumber !== "" && operator !== "" && secondNumber !== "") {
    let result = operate(operator, firstNumber, secondNumber);

    firstNumber = result;   // store result as new firstNumber
    secondNumber = "";      // reset second
}
        operator= e.target.value;
        display.textContent= firstNumber + " " + operator + " " ;
    })
})

buttons.forEach(element => {
    element.addEventListener("click", (e) => {
        if (!operator) {
            firstNumber += e.target.value;
            display.textContent = firstNumber;
        } else {
            secondNumber += e.target.value;
            display.textContent = firstNumber + " " + operator + " " + secondNumber;
        }
    });
});

let equal= document.querySelector(".equal");

equal.addEventListener("click",()=>{

    let operateResult=  operate(operator, firstNumber,secondNumber);
    if(!operateResult){
        display.textContent=0;
        firstNumber="";
    secondNumber= "";
    operator= "";
    }else{
 display.textContent= operateResult;
    firstNumber="";
    secondNumber= "";
    operator= "";
    }
   
})

let clear= document.querySelector(".clear");
clear.addEventListener("click",()=>{
    
        display.textContent= "0";
    
        firstNumber="";
    secondNumber= "";
    operator= "";
    }
)
