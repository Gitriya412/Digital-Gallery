let now = new Date();
let hour = now.getHours();

let greeting;

if (hour < 12) {
    greeting = "Good Morning!Have a great Day!! 🌞";
} else if (hour < 18) {
    greeting = "Good Afternoon! ☀️";
} else {
    greeting = "Good Evening! 🌙";
}

alert(greeting);
