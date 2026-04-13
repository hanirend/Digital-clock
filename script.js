// This function updates the clock every second
function updateClock() {
    // Create a new Date object with current time
    const now = new Date();

    // Get hours, minutes, seconds
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Add leading zero (e.g., 7 → 07)
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    // Format time string
    const timeString = `${hours}:${minutes}:${seconds}`;

    // Display time on the page
    document.getElementById('clock').textContent = timeString;

    // Get greeting based on hour
    const hour = now.getHours();
    let greetingText = '';

    if (hour < 12) {
        greetingText = '🌅 Good Morning!';
    } else if (hour < 18) {
        greetingText = '☀️ Good Afternoon!';
    } else {
        greetingText = '🌙 Good Evening!';
    }

    document.getElementById('greeting').textContent = greetingText;

    // Format date: e.g., "Monday, April 13, 2026"
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('en-US', options);
    document.getElementById('date').textContent = dateString;
}

// Run updateClock immediately so it doesn't wait 1 second
updateClock();

// Then run it every 1000 milliseconds (1 second)
setInterval(updateClock, 1000);