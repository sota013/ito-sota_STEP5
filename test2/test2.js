const colors = ["lightblue", "lightgreen", "lightcoral"];
let index = 0;

document.getElementById("button").addEventListener("click", function () {
    document.body.style.backgroundColor = colors[index];
    index++;
    if (index >= colors.length) {
    index = 0;
}
});