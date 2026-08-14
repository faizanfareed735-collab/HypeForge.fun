// HypeForge Authentication JavaScript

document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    // Login
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const email = document.getElementById("loginEmail").value.trim();
            const password = document.getElementById("loginPassword").value;

            if (!email || !password) {
                alert("Please enter your email and password.");
                return;
            }

            localStorage.setItem("hypeforgeUser", JSON.stringify({
                email: email,
                loggedIn: true
            }));

            alert("Login successful!");
            window.location.href = "dashboard.html";
        });
    }

    // Register
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("registerName").value.trim();
            const email = document.getElementById("registerEmail").value.trim();
            const password = document.getElementById("registerPassword").value;

            if (!name || !email || !password) {
                alert("Please fill in all fields.");
                return;
            }

            localStorage.setItem("hypeforgeUser", JSON.stringify({
                name: name,
                email: email,
                loggedIn: true
            }));

            alert("Account created successfully!");
            window.location.href = "dashboard.html";
        });
    }
});
