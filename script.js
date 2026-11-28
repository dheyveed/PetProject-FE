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
