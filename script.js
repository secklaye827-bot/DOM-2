document.addEventListener("DOMContentLoaded", function () {
    const box = document.getElementById("color-box");
    const button = document.getElementById("change-color-btn");

    button.addEventListener("click", function () {
        box.style.backgroundColor = "red";
    });
});