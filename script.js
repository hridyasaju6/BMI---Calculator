const form = document.getElementById("bmiForm");
const result = document.getElementById("result");
const categoryText = document.getElementById("category");
const adviceBox = document.getElementById("adviceBox");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let age = document.getElementById("age").value;
    let heightInput = document.getElementById("height").value;
    let weightInput = document.getElementById("weight").value;

    // 🚨 VALIDATION
    if (age === "" || age < 2 || age > 120) {
        alert("⚠️ Please enter a valid age (2 - 120)");
        return;
    }

    if (heightInput === "" || heightInput <= 0 || heightInput > 300) {
        alert("⚠️ Please enter a valid height in cm");
        return;
    }

    if (weightInput === "" || weightInput <= 0 || weightInput > 300) {
        alert("⚠️ Please enter a valid weight in kg");
        return;
    }

    // ✅ Continue calculation
    let height = heightInput / 100;
    let weight = weightInput;

    let bmi = weight / (height * height);
    bmi = Number(bmi.toFixed(2));

    result.innerText = bmi;

    let category, message, color;

    if (bmi < 18.5) {
        category = "Underweight";
        color = "#3498db";
        message = "You are underweight 😟. Try nutritious food.";
    } 
    else if (bmi < 25) {
        category = "Normal";
        color = "#2ecc71";
        message = "You are healthy 🙂. Keep it up!";
    } 
    else if (bmi < 30) {
        category = "Overweight";
        color = "#f39c12";
        message = "Slightly overweight 😐. Stay active.";
    } 
    else {
        category = "Obese";
        color = "#e74c3c";
        message = "Health risk 😨. Take care.";
    }

    categoryText.innerText = category;
    result.style.color = color;

    adviceBox.style.display = "block";
    adviceBox.innerHTML = "⚠️ " + message;
    adviceBox.style.borderLeft = `5px solid ${color}`;

    // ✅ AUTO SCROLL
    setTimeout(() => {
        adviceBox.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 200);
});

/* RESET */
form.addEventListener("reset", function() {
    result.innerText = "--";
    categoryText.innerText = "";
    adviceBox.style.display = "none";
});