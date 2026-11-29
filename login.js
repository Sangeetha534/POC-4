const loginform = document.getElementById("login-form");

loginform.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const formMessage = document.getElementById("formMessage");

    emailError.textContent = "";
    passwordError.textContent = "";
    formMessage.textContent = "";
    emailError.style.fontFamily='HankenGrotesk-Medium';
    passwordError.style.fontFamily='HankenGrotesk-Medium';

    if (email === "") {
        emailError.textContent = "Please enter your email.";
        emailError.style.color = "red";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = "Please enter a valid email.";
        emailError.style.color = "red";
        return;
    }

    if (password === "") {
        passwordError.textContent = "Please enter your password.";
        passwordError.style.color = "red";
        return;
    }

    if (password.length < 8) {
        passwordError.textContent = "Password must contain at least 8 characters.";
        passwordError.style.color = "red";
        return;
    }

    if (!/[A-Z]/.test(password)) {
        passwordError.textContent = "Password must contain an uppercase letter.";
        passwordError.style.color = "red";
        return;
    }

    if (!/[a-z]/.test(password)) {
        passwordError.textContent = "Password must contain a lowercase letter.";
        passwordError.style.color = "red";
        return;
    }

    if (!/[0-9]/.test(password)) {
        passwordError.textContent = "Password must contain a number.";
        passwordError.style.color = "red";
        return;
    }

    localStorage.setItem("useremail", email);

    formMessage.textContent = "Login successful!";
    formMessage.style.color = "green";
    formMessage.style.fontFamily='HankenGrotesk-Medium';

    setTimeout(function() {
        window.location.href = "dashboard.html";
    }, 1000);

});