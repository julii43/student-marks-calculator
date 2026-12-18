

let button = document.getElementById("calculate");

button.addEventListener("click", function() {

    let a = Number(document.getElementById("mark1").value);
    let b = Number(document.getElementById("mark2").value);
    let c = Number(document.getElementById("mark3").value);

    let total = a + b + c;
    let average = total / 3;

    document.getElementById("result").innerHTML =
        "Total: " + total + "<br>Average: " + average;

});