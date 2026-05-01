document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("button");
    const input = document.getElementById("inputText");
    const result = document.getElementById("result");

    button.addEventListener("click", function () {
        const value = input.value;
        if (value.trim() === "") {
        alert("入力値が空です");
        return;
    }

    result.textContent = value;
    result.classList.toggle("highlight");
    });
});