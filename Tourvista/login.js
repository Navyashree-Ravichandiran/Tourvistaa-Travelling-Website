function loginUser(event) {

    event.preventDefault();

    const email =
        document.getElementById("loginEmail").value.trim();

    const password =
        document.getElementById("loginPassword").value;


    // CHECK USER

    const savedUser =
        JSON.parse(localStorage.getItem("tourvistaaUser"));


    if (!savedUser) {

        alert(
            "No account found! ❌\n\n" +
            "Please create an account first."
        );

        return;
    }


    // CHECK EMAIL

    if (
        email.toLowerCase() !==
        savedUser.email.toLowerCase()
    ) {

        alert("Incorrect email address ❌");

        return;
    }


    // CHECK PASSWORD

    if (password !== savedUser.password) {

        alert("Incorrect password ❌");

        return;
    }


    // LOGIN SUCCESS

    localStorage.setItem(
        "tourvistaaLoggedIn",
        "true"
    );


    localStorage.setItem(
        "tourvistaaUserName",
        savedUser.name
    );


    alert(
        "Welcome back, " +
        savedUser.name +
        "! 🌿✈️\n\n" +
        "Login successful! 🎉"
    );


    // GO TO HOME

    window.location.href = "index.html";
}


// ================= SHOW / HIDE PASSWORD =================

function togglePassword() {

    const password =
        document.getElementById("loginPassword");

    const eyeIcon =
        document.getElementById("eyeIcon");


    if (password.type === "password") {

        password.type = "text";

        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash");

    } else {

        password.type = "password";

        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");
    }
}