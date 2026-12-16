if (localStorage.getItem("theme") === "dark" || localStorage.getItem("livespace-theme") === "dark") {
    document.body.classList.add("dark-mode");
    const modeBtn = document.getElementById("modeBtn");
    if (modeBtn) modeBtn.textContent = "☀️";
}

document.addEventListener("DOMContentLoaded", () => {
    const tabs = document.querySelectorAll(".tab-btn");
    const forms = document.querySelectorAll(".auth-form");
    const msgBox = document.getElementById("auth-message");

    const getUsers = () => JSON.parse(localStorage.getItem("livespace_users_db")) || [];
    const saveUsers = (users) => localStorage.setItem("livespace_users_db", JSON.stringify(users));

    const showMessage = (text, isError = false) => {
        msgBox.style.color = isError ? "#d93025" : "#1e8e3e";
        msgBox.textContent = text;
    };

    // Switch between Sign In & Create Account
    tabs.forEach((btn) => {
        btn.addEventListener("click", () => {
            tabs.forEach((t) => t.classList.remove("active"));
            forms.forEach((f) => f.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(`${btn.dataset.tab}-form`).classList.add("active");
            msgBox.textContent = "";
        });
    });

    // Show / Hide Password
    document.querySelectorAll(".toggle-pass").forEach((btn) => {
        btn.addEventListener("click", () => {
            const input = document.getElementById(btn.dataset.target);
            const isHidden = input.type === "password";
            input.type = isHidden ? "text" : "password";
            btn.textContent = isHidden ? "Hide" : "Show";
        });
    });

    // 1. Create Account -> Instant Redirect to Home Page
    document.getElementById("signup-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("reg-name").value.trim();
        const email = document.getElementById("reg-email").value.trim().toLowerCase();
        const password = document.getElementById("reg-pass").value;

        const users = getUsers();
        if (users.some((u) => u.email === email)) {
            showMessage("This email is already registered. Please sign in.", true);
            return;
        }

        users.push({ name, email, password });
        saveUsers(users);

        localStorage.setItem("livespace_user", JSON.stringify({ name, email }));
        window.location.replace("index.html"); // Instant redirect (0ms)
    });

    // 2. Sign In -> Instant Redirect to Home Page
    document.getElementById("signin-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const password = document.getElementById("login-pass").value;

        const users = getUsers();
        const matchedUser = users.find((u) => u.email === email && u.password === password);

        if (!matchedUser) {
            showMessage("Invalid email or password. Please try again or create an account.", true);
            return;
        }

        localStorage.setItem("livespace_user", JSON.stringify({ name: matchedUser.name, email: matchedUser.email }));
        window.location.replace("index.html"); // Instant redirect (0ms)
    });

    // 3. Instant Demo Login -> Instant Redirect to Home Page
    document.getElementById("demo-login").addEventListener("click", () => {
        localStorage.setItem("livespace_user", JSON.stringify({ name: "Demo Client", email: "demo@livespace.in" }));
        window.location.replace("index.html"); // Instant redirect (0ms)
    });
});
