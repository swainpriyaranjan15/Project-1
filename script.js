function checkPassword(){

let pass =
document.getElementById("pass").value;

let confirm =
document.getElementById("confirm").value;

if(pass !== confirm){
    alert("Passwords do not match");
    return false;
}

alert("Signup Successful");
return true;

}

// Show/Hide Password

function togglePassword(){

let pass =
document.getElementById("pass");

if(pass.type === "password"){
    pass.type = "text";
}
else{
    pass.type = "password";
}

}

// Show/Hide Confirm Password

function toggleConfirmPassword(){

let confirm =
document.getElementById("confirm");

if(confirm.type === "password"){
    confirm.type = "text";
}
else{
    confirm.type = "password";
}

}
function checkPassword(){

let pass =
document.getElementById("pass").value;

let confirm =
document.getElementById("confirm").value;

if(pass !== confirm){
    alert("Passwords do not match");
    return false;
}

alert("Signup Successful");
return true;

}

function togglePassword(){

let pass =
document.getElementById("pass");

if(pass.type === "password"){
    pass.type = "text";
}
else{
    pass.type = "password";
}

}

function toggleConfirmPassword(){

let confirm =
document.getElementById("confirm");

if(confirm.type === "password"){
    confirm.type = "text";
}
else{
    confirm.type = "password";
}

}