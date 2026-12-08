// ================= CREATE ACCOUNT =================

function createAccount(event) {

    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;


    // NAME

    if (name === "") {
        alert("Please enter your full name 👤");
        return;
    }


    // EMAIL

    if (email === "") {
        alert("Please enter your email 📧");
        return;
    }


    // PASSWORD

    if (password.length < 6) {
        alert("Password must contain at least 6 characters 🔐");
        return;
    }


    // CONFIRM PASSWORD

    if (password !== confirmPassword) {
        alert("Passwords do not match ❌");
        return;
    }


    // TERMS

    if (!terms) {
        alert("Please accept the Terms & Conditions.");
        return;
    }


    // CHECK EXISTING USER

    const existingUser =
        JSON.parse(localStorage.getItem("tourvistaaUser"));


    if (
        existingUser &&
        existingUser.email.toLowerCase() === email.toLowerCase()
    ) {

        alert(
            "An account with this email already exists. 📧"
        );

        return;
    }


    // SAVE USER

    const user = {
        name: name,
        email: email,
        password: password
    };


    localStorage.setItem(
        "tourvistaaUser",
        JSON.stringify(user)
    );


    // SUCCESS

    alert(
        "Account created successfully! 🎉\n\n" +
        "Welcome to TOURVISTAA, " + name + " 🌿✈️"
    );


    // GO TO LOGIN

    window.location.href = "login.html";
}