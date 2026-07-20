const username = document.getElementById("username");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const error = document.getElementById("error");
const togglePassword = document.querySelector(".togglePassword");

togglePassword.addEventListener("click", () => {

    if(password.type==="password"){

        password.type="text";

        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    }else{

        password.type="password";

        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");

    }

});

loginBtn.addEventListener("click",()=>{

    if(username.value==="admin" && password.value==="admin123"){

        window.location.href="dashboard.html";

    }else{

        error.innerHTML="Invalid Username or Password";

    }

});