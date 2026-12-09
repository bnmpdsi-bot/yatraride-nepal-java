
// Check whether admin is already logged in
async function checkSession() {
    try {
        const response = await fetch("/api/admin/session");
        const result = await response.json();

        if (result.authenticated) {
            window.location.href = "/admin.html";
        }
    } catch (error) {
        console.error("Session check failed:", error);
    }
}

// Handle login form
document.getElementById("loginForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    message.textContent = "Checking login...";
    message.className = "mt-3 text-secondary";

    try {
        // Get CSRF token
        const csrfResponse = await fetch("/api/csrf-token");

        if (!csrfResponse.ok) {
            throw new Error("Unable to verify login request.");
        }

        const { token } = await csrfResponse.json();

        // Send login request with CSRF token
        const response = await fetch("/api/admin/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-csrf-token": token
            },
            body: JSON.stringify({
                username,
                password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Login failed.");
        }

        message.textContent = "Login successful!";
        message.className = "mt-3 text-success";

        window.location.href = "/admin.html";

    } catch (error) {
        message.textContent = error.message;
        message.className = "mt-3 text-danger";
    }
});

// Run session check
checkSession();

