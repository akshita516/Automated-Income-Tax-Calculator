function toggleForgotPassword() {
    const forgotPasswordDiv = document.getElementById("forgotPassword");
    const toggleLink = document.querySelector(".toggle-link");

    if (forgotPasswordDiv.style.display === "none" || forgotPasswordDiv.style.display === "") {
        forgotPasswordDiv.style.display = "block";
        toggleLink.classList.add("active");
    } else {
        forgotPasswordDiv.style.display = "none";
        toggleLink.classList.remove("active");
    }
}