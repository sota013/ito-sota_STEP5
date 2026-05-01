let count = 0;

document.getElementById("addButton").addEventListener("click", function () {
    const input = document.getElementById("inputText");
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
});

tdBtn.appendChild(delBtn);

tr.appendChild(tdText);
tr.appendChild(tdBtn);

document.getElementById("tableBody").appendChild(tr);

input.value = "";

count++;
document.getElementById("count").textContent = count;

    if (count >= 3) {
    document.getElementById("addButton").style.display = "none";
}
});