
const textBox = document.getElementById("textbox");
const toFahrenheit = document.getElementById("toFahrenheit"); 
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");
let temp;

function convert(){
    if(toFahrenheit.checked){
        temp = Number(textBox.value);
        temp = temp * 9/5 + 32;
        result.textContent = temp.toFixed(1) + " Degrees Fahrenhiet"
    }//end if
    else if(toCelsius.checked){
        temp = Number(textBox.value);
        temp = (temp - 32) * (5/9);
        result.textContent = temp.toFixed(1) + " Degrees Celcius"
    }//end else if
    else{
        result.textContent = "Select a unit";
    }//end else
}//end function convert