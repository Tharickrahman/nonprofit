// Show / Hide Password
function togglePassword() {
    const pass = document.getElementById("password");
    pass.type = pass.type === "password" ? "text" : "password";
}

// Form Submit
const form = document.getElementById("signupForm");
const popup = document.getElementById("successPopup");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const pass = document.getElementById("password").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (pass !== confirm) {
        alert("Passwords do not match!");
        return;
    }

    popup.classList.remove("hidden");
});

// Close Popup
function closePopup() {
    popup.classList.add("hidden");
}
