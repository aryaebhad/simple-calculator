const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        if(button.classList.contains("clear")){
            clearDisplay();
        }

        else if(button.classList.contains("backspace")){
            backspace();
        }

        else if(button.classList.contains("equal")){
            calculate();
        }

        else{
            appendValue(button.dataset.value);
        }

    });

});

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function backspace(){
    display.value = display.value.slice(0,-1);
}

function calculate(){
    try{
        let expression = display.value.replace(/%/g,"/100");
        display.value = eval(expression);
    }

    catch{
        display.value = "Error";
    }
}

document.addEventListener("keydown",(event)=>{

    const key = event.key;

    if(!isNaN(key)){
        appendValue(key);
    }

    else if(["+","-","*","/",".","%"].includes(key)){
        appendValue(key);
    }

    else if(key === "Enter"){
        calculate();
    }

    else if(key === "Backspace"){
        backspace();
    }

    else if(key === "Escape"){
        clearDisplay();
    }

});