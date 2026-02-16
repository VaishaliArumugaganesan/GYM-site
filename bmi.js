function calcBMI(){

let h=document.getElementById("height").value;
let w=document.getElementById("weight").value;

if(h=="" || w==""){
alert("Enter values");
return;
}

let bmi=w/(h*h);
let msg="";

if(bmi<18.5) msg="Underweight";
else if(bmi<25) msg="Normal";
else if(bmi<30) msg="Overweight";
else msg="Obese";

document.getElementById("result").innerHTML =
"BMI: "+bmi.toFixed(2)+" ("+msg+")";
}
