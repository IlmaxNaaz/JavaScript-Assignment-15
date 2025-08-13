function validate(){
    let mob = document.getElementById("t1").value;

    if(mob==""){
        document.getElementById("s1").innerHTML = "Please Enter the Mobile Number";
    }
    else if(isNaN(mob)){
        document.getElementById("s1").innerHTML = "Please Enter Only Digits";
    }
    else if(mob.length != 10){
        document.getElementById("s1").innerHTML = "Please Enter 10 digits number";
    }
    else if(!(mob.startsWith("9") || mob.startsWith("8") || mob.startsWith("7") || mob.startsWith("6") || mob.startsWith("5"))){
        document.getElementById("s1").innerHTML = "Please Enter valid mobile number";
    }
    else {
		document.getElementById("s1").innerHTML="Ok, You Entered a Valid Mobile Number";
	}
}