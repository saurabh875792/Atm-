function withdrawal(){
   
    let b=Number(document.getElementById("total").innerHTML);
     let a=document.getElementById("withdraw").valueAsNumber || 0;
    let d=document.getElementById("deposit").valueAsNumber || 0;
    let e=(b-a)+d;
    document.getElementById("total").innerHTML=e;
     
    
    
 
} 
window.onload = function(){
document.getElementById("total").innerHTML=5000;
 }

