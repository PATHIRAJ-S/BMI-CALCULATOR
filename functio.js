function caluclater(){
   let weightinput=prompt("enter your weight kg :")
   let higthinput=prompt("enter your hight cm :")

   let weight=parseFloat(weightinput)
   let hight=parseFloat(higthinput)
 
   let thight=hight/100
   let tweight= weight/(thight*thight);

   let total= tweight


   document.getElementById("result").innerText=`your BMI is : ${ total.toFixed(2)}`;
}
onn()