document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");
    const passwordInput = document.querySelector("input[name='password']");
    const emailInput = document.querySelector("input[name='email']");
    const nameInput = document.querySelector("input[name='name']");

    // Create an area below password for feedback
    const passwordFeedback = document.createElement("p");
    passwordFeedback.style.color = "red";
    passwordInput.insertAdjacentElement("afterend", passwordFeedback);

    // Password strength check
    passwordInput.addEventListener("input", () => {
        const password = passwordInput.value;

        if (password.length < 6) {
            passwordFeedback.textContent = "Password must be at least 6 characters.";
        } else if (!/[A-Z]/.test(password)) {
            passwordFeedback.textContent = "Include at least 1 uppercase letter.";
        } else if (!/[0-9]/.test(password)) {
            passwordFeedback.textContent = "Include at least 1 number.";
        } else {
            passwordFeedback.textContent = "";
        }
    });

    // Form submission validation
    form.addEventListener("submit", (e) => {
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (name === "" || email === "" || password === "") {
            alert("All fields are required.");
            e.preventDefault();
            return;
        }

        // Email validation
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            e.preventDefault();
            return;
        }

        // Password validation
        if (password.length < 6 || 
            !/[A-Z]/.test(password) || 
            !/[0-9]/.test(password)) {
            
            alert("Password is too weak. Please improve it.");
            e.preventDefault();
            return;
        }
    });

});
