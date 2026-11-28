document.querySelectorAll(".password-toggle").forEach((toggle) => {
    toggle.addEventListener("click", () => {
        const inputId = toggle.getAttribute("aria-controls");
        const input = document.getElementById(inputId);
        const shouldShow = input.type === "password";

        input.type = shouldShow ? "text" : "password";
        toggle.textContent = shouldShow ? "Hide" : "Show";
        toggle.setAttribute("aria-pressed", String(shouldShow));
        toggle.setAttribute(
            "aria-label",
            `${shouldShow ? "Hide" : "Show"} ${inputId === "password" ? "password" : "confirm password"}`
        );
    });
});

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

if (password && confirmPassword) {
    const validateConfirmation = () => {
        confirmPassword.setCustomValidity(
            confirmPassword.value && confirmPassword.value !== password.value
                ? "Passwords do not match"
                : ""
        );
    };

    password.addEventListener("input", validateConfirmation);
    confirmPassword.addEventListener("input", validateConfirmation);
}

const loginForm = document.getElementById("login-form");
const username = document.getElementById("username");
const loginMessage = document.getElementById("login-message");

if (loginForm && username && password && loginMessage) {
    const validateLoginField = (input, emptyMessage, shortMessage, minimumLength) => {
        const value = input.value.trim();

        if (!value) {
            input.setCustomValidity(emptyMessage);
        } else if (value.length < minimumLength) {
            input.setCustomValidity(shortMessage);
        } else {
            input.setCustomValidity("");
        }
    };

    const validateLogin = () => {
        validateLoginField(
            username,
            "Please enter your username or email",
            "Username or email must be at least 3 characters",
            3
        );
        validateLoginField(
            password,
            "Please enter your password",
            "Password must be at least 8 characters",
            8
        );
    };

    username.addEventListener("input", () => {
        username.setCustomValidity("");
        loginMessage.textContent = "";
    });
    password.addEventListener("input", () => {
        password.setCustomValidity("");
        loginMessage.textContent = "";
    });

    loginForm.addEventListener("submit", (event) => {
        validateLogin();

        if (!loginForm.checkValidity()) {
            event.preventDefault();
            loginForm.reportValidity();
            return;
        }

        loginMessage.textContent = "";
    });
}
