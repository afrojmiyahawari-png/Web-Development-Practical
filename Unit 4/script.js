
document.getElementById("calculate").addEventListener("click", function() {

    let name = document.getElementById("name").value;

    let m1 = Number(document.getElementById("m1").value);
    let m2 = Number(document.getElementById("m2").value);
    let m3 = Number(document.getElementById("m3").value);
    let m4 = Number(document.getElementById("m4").value);
    let m5 = Number(document.getElementById("m5").value);

    if (name === "" || 
        [m1,m2,m3,m4,m5].some(m => m < 0 || m > 100)) {
        document.getElementById("result").innerHTML =
            "Please enter valid details and marks between 0 and 100.";
        return;
    }

    let total = m1 + m2 + m3 + m4 + m5;
    let percentage = total / 5;
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 40) {
        grade = "D";
    } else {
        grade = "F";
    }

    document.getElementById("result").innerHTML =
        "Name: " + name +
        "<br>Total: " + total +
        "<br>Percentage: " + percentage + "%" +
        "<br>Grade: " + grade;
});
