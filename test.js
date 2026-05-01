for (let i = 1; i <= 5; i++) {
    console.log(i);
}

document.addEventListener("DOMContentLoaded", function () {
    const addBtn = document.getElementById("addButton");
    const input = document.getElementById("inputText");
    const tableBody = document.getElementById("tableBody");
    const countText = document.getElementById("count");

    const colors = ["lightblue", "lightgreen", "lightcoral"];
    let colorIndex = 0;

    const colorBtn = document.getElementById("colorBtn");

    if (colorBtn) {
        colorBtn.addEventListener("click", function () {
        document.body.style.backgroundColor = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length;
    });
    }

    addBtn.addEventListener("click", function () {
        const value = input.value.trim();
        
        if (value === "") {
        alert("入力値が空です");
        return;
    }

    const tr = document.createElement("tr");

    const tdText = document.createElement("td");
    tdText.textContent = value;

    tdText.classList.toggle("highlight");
    const tdBtn = document.createElement("td");
    const delBtn = document.createElement("button");
    delBtn.textContent = "削除";

    delBtn.addEventListener("click", function () {
        tr.remove();
        updateCount();
    });

    tdBtn.appendChild(delBtn);
    tr.appendChild(tdText);
    tr.appendChild(tdBtn);

    tableBody.appendChild(tr);

    if (tableBody.children.length > 3) {
        tableBody.removeChild(tableBody.firstElementChild);
    }

    input.value = "";

    updateCount();
    });

    function updateCount() {
    const count = tableBody.children.length;
    countText.textContent = count;
    }
});