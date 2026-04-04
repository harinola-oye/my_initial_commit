console.log("successfully connected");

let password = document.getElementById("password")
let togglePassword = document.getElementById("togglePassword")
let message = document.getElementById("message")



togglePassword.onclick  = function() {
    if(password.type === "password"){
        password.type = "text"
        message.textContent = "Hide Password"
    } else{
        password.type = "password"
        message.textContent ="Show Password"
    }
}