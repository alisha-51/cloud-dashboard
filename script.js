let charts = [];

const datasets = {
    "AQI": [80,120,150,200,170,140],
    "Sales": [200,300,250,400,500,450],
    "Traffic": [1000,1200,1100,1500,1700,1600]
};

function getType(){
    return new URLSearchParams(window.location.search).get("type");
}

function goHome(){
    window.location.href = "index.html";
}

window.onload = function(){
    let type = getType();
    document.getElementById("title").innerText = type + " Dashboard";
    updateDashboard(datasets[type], type);
};

function useCustomData(){
    let input = document.getElementById("userInput").value;
    if(!input) return alert("Enter values");

    let values = input.split(",").map(Number);
    updateDashboard(values, "Custom Data");
}

function updateDashboard(values, name){

    document.getElementById("loading").style.display = "block";

    setTimeout(() => {

        document.getElementById("loading").style.display = "none";

        let labels = values.map((_,i)=>"Data"+(i+1));

        let total = values.reduce((a,b)=>a+b,0);
        let avg = total/values.length;
        let max = Math.max(...values);
        let min = Math.min(...values);
        let growth = ((values.at(-1)-values[0])/values[0]*100).toFixed(2);

        let status = avg<100?"Good 🟢":"Moderate 🟡";
        let trend = values[0]<values.at(-1)?"Increasing 📈":"Decreasing 📉";

        document.getElementById("metrics").innerHTML = `
            <div class="card">Total<br>${total}</div>
            <div class="card">Avg<br>${avg.toFixed(2)}</div>
            <div class="card">Max<br>${max}</div>
            <div class="card">Min<br>${min}</div>
            <div class="card">Growth<br>${growth}%</div>
            <div class="card">Status<br>${status}</div>
            <div class="card">Trend<br>${trend}</div>
        `;

        charts.forEach(c=>c.destroy());
        charts=[];

        function create(id,type){
            let chart=new Chart(document.getElementById(id),{
                type:type,
                data:{labels:labels,datasets:[{label:name,data:values}]},
                options:{animation:{duration:1500}}
            });
            charts.push(chart);
        }

        create("lineChart","line");
        create("barChart","bar");
        create("pieChart","pie");
        create("doughnutChart","doughnut");
        create("radarChart","radar");

    }, 800);
}