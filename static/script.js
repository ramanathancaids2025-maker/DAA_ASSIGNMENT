const slider = document.getElementById("n");
const value = document.getElementById("value");
const result = document.getElementById("result");

function update() {

    let n = Number(slider.value);

    value.innerHTML = "n = " + n;

    result.innerHTML =
    "<li>O(1) = 1</li>" +
    "<li>O(log n) = " + Math.log2(n).toFixed(2) + "</li>" +
    "<li>O(n) = " + n + "</li>" +
    "<li>O(n log n) = " + (n * Math.log2(n)).toFixed(2) + "</li>" +
    "<li>O(n²) = " + (n * n) + "</li>";
}

slider.addEventListener("input", update);

update();