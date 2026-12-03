// Send credentials to the backend; the browser must not access the database directly.

/*
In script.js:

Remove demoUsername and demoPassword.
Make the form’s submit handler async.
After the existing form validation, send the credentials to your backend:

*/
const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({
        username: enteredUsername,
        password: enteredPassword
    })
});

if (response.status === 401) {
    loginMessage.textContent = "Invalid username or password";
    return;
}

if (!response.ok) {
    loginMessage.textContent = "Unable to sign in right now. Please try again.";
    return;
}

loginMessage.textContent = "Login successful";

/*
The backend endpoint /api/auth/login must look up the username and verify the submitted password against a securely hashed password in the database. Database credentials and password-checking logic belong on the backend, never in script.js. The credentials: "include" option supports a backend session cookie.
*/