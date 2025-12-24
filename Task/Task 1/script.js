document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("ideaForm");
    const button = document.getElementById("submitBtn");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // stops page reload

        // Change button color after click
        button.style.backgroundColor = "#28a745"; 
        button.textContent = "Submitted!";

        // Optional: Clear input field
        document.getElementById("ideaInput").value = "";
    });

});
