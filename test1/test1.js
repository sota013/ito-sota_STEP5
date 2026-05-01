document.getElementById("button").addEventListener("click", function () {
    const input = document.getElementById("inputText").value;
    if (input.trim() === "") {alert("入力値が空です");
    } else {
        document.getElementById("result").textContent = input;
    }
});