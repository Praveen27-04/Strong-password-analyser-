
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const progressBar = document.getElementById("progressBar");
const strengthText = document.getElementById("strengthText");
const strengthPercent = document.getElementById("strengthPercent");
const matchMessage = document.getElementById("matchMessage");

const requirements = {
    length: document.getElementById("length"),
    uppercase: document.getElementById("uppercase"),
    lowercase: document.getElementById("lowercase"),
    number: document.getElementById("number"),
    special: document.getElementById("special")
};

// Check password requirements
function checkStrength() {
    const value = password.value;

    const checks = {
        length: value.length >= 8,
        uppercase: /[A-Z]/.test(value),
        lowercase: /[a-z]/.test(value),
        number: /[0-9]/.test(value),
        special: /[^A-Za-z0-9]/.test(value)
    };

    let score = 0;

    for (const key in checks) {
        const item = requirements[key];

        if (checks[key]) {
            score += 20;
            item.classList.add("valid");
            item.textContent = "✓ " + item.textContent.slice(2);
        } else {
            item.classList.remove("valid");
            item.textContent = "○ " + item.textContent.slice(2);
        }
    }

    // Determine strength
    let strength = "Very Weak";
    let color = "#ef4444";

    if (score >= 40) {
        strength = "Weak";
        color = "#f97316";
    }

    if (score >= 60) {
        strength = "Medium";
        color = "#eab308";
    }

    if (score === 80) {
        strength = "Strong";
        color = "#22c55e";
    }

    if (score === 100) {
        strength = "Very Strong";
        color = "#16a34a";
    }

    if (value.length === 0) {
        strength = "No password entered";
        color = "#ef4444";
    }

    progressBar.style.width = score + "%";
    progressBar.style.background = color;

    strengthText.textContent = strength;
    strengthPercent.textContent = score + "%";

    checkMatch();
}

// Confirm password validation
function checkMatch() {
    const first = password.value;
    const second = confirmPassword.value;

    if (!second) {
        matchMessage.textContent = "";
    } else if (first === second) {
        matchMessage.textContent = "✓ Passwords match";
        matchMessage.style.color = "#4ade80";
    } else {
        matchMessage.textContent = "✗ Passwords do not match";
        matchMessage.style.color = "#ef4444";
    }
}

// Show / Hide password
function toggleVisibility(input, button) {
    const isHidden = input.type === "password";

    input.type = isHidden ? "text" : "password";
    button.textContent = isHidden ? "Hide" : "Show";
}

document.getElementById("togglePassword")
    .addEventListener("click", function () {
        toggleVisibility(password, this);
    });

document.getElementById("toggleConfirm")
    .addEventListener("click", function () {
        toggleVisibility(confirmPassword, this);
    });

// Live checking
password.addEventListener("input", checkStrength);
confirmPassword.addEventListener("input", checkMatch);

// Form submission
document.getElementById("passwordForm")
    .addEventListener("submit", function (event) {
        event.preventDefault();

        const allValid = Object.values(requirements)
            .every(item => item.classList.contains("valid"));

        if (!password.value) {
            matchMessage.textContent = "Please enter a password.";
            matchMessage.style.color = "#ef4444";
            return;
        }

        if (!allValid) {
            matchMessage.textContent =
                "Please complete all password requirements.";
            matchMessage.style.color = "#ef4444";
            return;
        }

        if (password.value !== confirmPassword.value) {
            matchMessage.textContent =
                "Passwords do not match!";
            matchMessage.style.color = "#ef4444";
            return;
        }

        matchMessage.textContent =
            "✓ Password meets all listed requirements!";
        matchMessage.style.color = "#4ade80";
    });

// Reset everything
document.getElementById("resetBtn")
    .addEventListener("click", function () {
        setTimeout(() => {
            for (const key in requirements) {
                requirements[key].classList.remove("valid");
                requirements[key].textContent =
                    "○ " + requirements[key].textContent.slice(2);
            }

            progressBar.style.width = "0%";
            progressBar.style.background = "#ef4444";

            strengthText.textContent = "No password entered";
            strengthPercent.textContent = "0%";

            matchMessage.textContent = "";

            password.type = "password";
            confirmPassword.type = "password";

            document.getElementById("togglePassword").textContent = "Show";
            document.getElementById("toggleConfirm").textContent = "Show";
        }, 0);
    });
