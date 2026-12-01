// Password visibility toggle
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

// Shared password inputs support both signup confirmation and login validation.
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");

// Keep the signup confirmation field synchronized with the password field.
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

// Login page elements and demo authentication configuration.
const loginForm = document.getElementById("login-form");
const username = document.getElementById("username");
const loginMessage = document.getElementById("login-message");

if (loginForm && username && password && loginMessage) {
    // Demo credentials are for local demonstration only, not production authentication.
    const demoUsername = "demo";
    const demoPassword = "demo1234";

    // Validate a login field's value and set a field-specific message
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

    // Apply the minimum-length and non-empty checks before authentication.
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

    // Clear stale validation feedback as the user corrects either field.
    username.addEventListener("input", () => {
        username.setCustomValidity("");
        loginMessage.textContent = "";
    });
    password.addEventListener("input", () => {
        password.setCustomValidity("");
        loginMessage.textContent = "";
    });

    // Validate fields, then compare them with the demo credentials.
    loginForm.addEventListener("submit", (event) => {
        validateLogin();

        if (!loginForm.checkValidity()) {
            event.preventDefault();
            loginForm.reportValidity();
            return;
        }

        event.preventDefault();
        const enteredUsername = username.value.trim().toLowerCase();
        const enteredPassword = password.value;

        if (enteredUsername !== demoUsername || enteredPassword !== demoPassword) {
            password.setCustomValidity("Invalid username or password");
            loginMessage.textContent = "Invalid username or password";
            password.reportValidity();
            return;
        }

        loginMessage.textContent = "Login successful";
    });
}
