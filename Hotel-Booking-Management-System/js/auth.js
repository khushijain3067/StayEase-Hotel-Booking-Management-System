document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    if (signupForm) {
        signupForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const name = document.getElementById("signupName").value.trim();
            const email = document.getElementById("signupEmail").value.trim().toLowerCase();
            const password = document.getElementById("signupPassword").value;
            const confirmPassword = document.getElementById("confirmPassword").value;
            const message = document.getElementById("signupMessage");

            if (name.length < 2 || !isValidEmail(email) || password.length < 6) {
                showMessage(message, "Enter a valid name and email. Password must be at least 6 characters.", true);
                return;
            }
            if (password !== confirmPassword) {
                showMessage(message, "The passwords do not match.", true);
                return;
            }

            const users = getStoredData("stayEaseUsers", []);
            if (users.some((user) => user.email === email)) {
                showMessage(message, "An account with this email already exists. Please log in.", true);
                return;
            }

            // Passwords are stored as plain text only for this local classroom demo.
            users.push({ id: `user-${Date.now()}`, name, email, password });
            saveStoredData("stayEaseUsers", users);
            saveStoredData("stayEaseCurrentUser", { name, email });
            showMessage(message, "Account created successfully. Redirecting...", false);
            setTimeout(() => window.location.href = "index.html", 700);
        });
    }

    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const email = document.getElementById("loginEmail").value.trim().toLowerCase();
            const password = document.getElementById("loginPassword").value;
            const message = document.getElementById("loginMessage");
            const users = getStoredData("stayEaseUsers", []);
            const matchedUser = users.find((user) => user.email === email && user.password === password);

            if (!isValidEmail(email) || !password) {
                showMessage(message, "Please enter a valid email and password.", true);
                return;
            }
            if (!matchedUser) {
                showMessage(message, "We couldn't find an account with those details.", true);
                return;
            }

            saveStoredData("stayEaseCurrentUser", {
                name: matchedUser.name,
                email: matchedUser.email
            });
            showMessage(message, "Logged in successfully. Redirecting...", false);
            setTimeout(() => window.location.href = "index.html", 700);
        });
    }
});

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showMessage(element, message, isError) {
    element.textContent = message;
    element.className = isError ? "form-message error-message" : "form-message success-message";
}