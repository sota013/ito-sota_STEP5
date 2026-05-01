let count = 0;

document.addEventListener("DOMContentLoaded", function () {
    const addBtn = document.getElementById("addButton");
    const input = document.getElementById("inputText");
    const tableBody = document.getElementById("tableBody");
    const countText = document.getElementById("count");
    
    addButton.addEventListener("click", function () {
    const value = input.value.trim();

    if (value === "") {
        alert("入力値が空です");
        return;
    }

    const tr = document.createElement("tr");

    const tdText = document.createElement("td");
    tdText.textContent = value;

    const tdBtn = document.createElement("td");
    const delBtn = document.createElement("button");
    delBtn.textContent = "削除";

    delBtn.addEventListener("click", function () {
    tr.remove();

    count--;
    countText.textContent = count;

    if (count < 3) {
        addButton.style.display = "inline-block";
    }
    });

    tdBtn.appendChild(delBtn);
    tr.appendChild(tdText);
    tr.appendChild(tdBtn);
    tableBody.appendChild(tr);

    input.value = "";

    count++;
    countText.textContent = count;

    if (count >= 3) {
    addBtn.style.display = "none";
    }
});
});