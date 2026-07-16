let display=document.getElementById("display");
let buttons=document.querySelectorAll(".switch,#result,#backspace,#clear");

buttons.forEach(button =>{
    button.addEventListener("click",function()
    {
    console.log(button.innerText);
    
    if(button.innerText === "=")
    {
        try{
        display.value=eval(display.value);
        }
        catch{
            display.value = "Error";
        }
    }
    else if(button.innerText === "AC")
    {
        display.value = " ";
    }
    else if(button.innerText === "Bs")
    {
        display.value = display.value.slice(0,-1);
    }
    else {
        display.value += button.innerText;
    };
    });
    });

