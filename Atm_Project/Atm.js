function atm(){
    let a=document.getElementById("userid").valueAsNumber;
    let b=document.getElementById("pin").valueAsNumber;
    if(a==101 && b==1234){
        window.location.href = "withdraw.html"; 
    }
    else{
        alert("error")
    }
}
