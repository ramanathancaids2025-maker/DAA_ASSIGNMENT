const slider = document.getElementById("slider");
const nValue = document.getElementById("nValue");
const o1 = document.getElementById("o1");
const olog = document.getElementById("olog");
const on = document.getElementById("on");
const onlogn = document.getElementById("onlogn");
const on2 = document.getElementById("on2");
const ctx = document.getElementById("chart");

let chart;

function draw() {
    const n = parseInt(slider.value, 10);

    nValue.innerHTML = "n = " + n;
    o1.innerHTML = 1;
    olog.innerHTML = Math.log2(n).toFixed(2);
    on.innerHTML = n;
    onlogn.innerHTML = (n * Math.log2(n)).toFixed(2);
    on2.innerHTML = n * n;

    const labels = [];
    const c1 = [];
    const c2 = [];
    const c3 = [];
    const c4 = [];
    const c5 = [];

    for (let i = 1; i <= n; i++) {
        labels.push(i);
        c1.push(1);
        c2.push(Math.log2(i));
        c3.push(i);
        c4.push(i * Math.log2(i));
        c5.push(i * i);
    }

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'O(1)',
                    data: c1,
                    borderColor: 'red',
                    fill: false
                },
                {
                    label: 'O(log n)',
                    data: c2,
                    borderColor: 'green',
                    fill: false
                },
                {
                    label: 'O(n)',
                    data: c3,
                    borderColor: 'blue',
                    fill: false
                },
                {
                    label: 'O(n log n)',
                    data: c4,
                    borderColor: 'orange',
                    fill: false
                },
                {
                    label: 'O(n²)',
                    data: c5,
                    borderColor: 'purple',
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Time Complexity Comparison'
                },
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

slider.addEventListener("input", draw);
draw();
