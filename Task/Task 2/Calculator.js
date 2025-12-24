function addNumbers() {
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;

    // Convert input to numbers
    n1 = Number(n1);
    n2 = Number(n2);

    let sum = n1 + n2;

    document.getElementById("result").innerText = "Result: " + sum;
}
