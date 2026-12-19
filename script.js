document.addEventListener("DOMContentLoaded", function () {
    // 1. Mode Terang / Gelap
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);

    if (themeToggle) {
        themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";
        themeToggle.addEventListener("click", function () {
            const current = document.documentElement.getAttribute("data-theme");
            const next = current === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            localStorage.setItem("theme", next);
            themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
        });
    }

    // 2. Pindah Form Masuk & Daftar
    const tabLogin = document.getElementById("tabLogin");
    const tabRegister = document.getElementById("tabRegister");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    if (tabLogin && tabRegister) {
        tabLogin.addEventListener("click", function (e) {
            e.preventDefault();
            loginForm.style.display = "block";
            registerForm.style.display = "none";
        });
        tabRegister.addEventListener("click", function (e) {
            e.preventDefault();
            registerForm.style.display = "block";
            loginForm.style.display = "none";
        });
    }

    // 3. Proses Daftar Akun
    if (registerForm) {
        registerForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = document.getElementById("regName").value.trim();
            const email = document.getElementById("regEmail").value.trim().toLowerCase();
            const password = document.getElementById("regPassword").value;
            const msg = document.getElementById("registerMessage");

            const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];
            if (users.some(u => u.email === email)) {
                msg.className = "error-msg";
                msg.textContent = "Email sudah terdaftar. Silakan masuk.";
                return;
            }

            users.push({ name: name, email: email, password: password });
            localStorage.setItem("registeredUsers", JSON.stringify(users));

            registerForm.reset();
            loginForm.style.display = "block";
            registerForm.style.display = "none";

            const loginMsg = document.getElementById("loginMessage");
            document.getElementById("loginEmail").value = email;
            loginMsg.className = "success-msg";
            loginMsg.textContent = "Pendaftaran berhasil! Silakan masukkan password.";
        });
    }

    // 4. Proses Login
    if (loginForm) {
        if (localStorage.getItem("isLoggedIn") === "true") {
            window.location.replace("index.html");
            return;
        }
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const email = document.getElementById("loginEmail").value.trim().toLowerCase();
            const password = document.getElementById("loginPassword").value;
            const msg = document.getElementById("loginMessage");

            const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];
            const valid = users.find(u => u.email === email && u.password === password);

            if (valid) {
                localStorage.setItem("isLoggedIn", "true");
                localStorage.setItem("currentUser", JSON.stringify(valid));
                window.location.replace("index.html");
            } else {
                msg.className = "error-msg";
                msg.textContent = "Email atau password salah, atau belum terdaftar.";
            }
        });
    }

    // 5. Proteksi Halaman & Tombol Keluar (Disesuaikan ke halaman.html)
    const isLoginPage = window.location.pathname.includes("halaman.html");
    if (!isLoginPage && localStorage.getItem("isLoggedIn") !== "true") {
        window.location.replace("halaman.html");
        return;
    }

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            localStorage.removeItem("isLoggedIn");
            localStorage.removeItem("currentUser");
            window.location.replace("halaman.html");
        });
    }

    // 6. Menu Mobile
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));
        navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("active")));
    }
});
