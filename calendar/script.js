

const week = document.getElementById("week");
const day = document.getElementById("day");
const month = document.getElementById("month");
const year = document.getElementById("year");

const date = new Date();


// Get weekday (like "Tuesday")
week.innerText = date.toLocaleDateString('en-US', { weekday: 'long' });

// Get day number (like "14")
day.innerText = date.toLocaleDateString('en-US', { day: 'numeric' });

// Get month name (like "October")
month.innerText = date.toLocaleDateString('en-US', { month: 'long' });

// Get year number (like "2025")
year.innerText = date.toLocaleDateString('en-US', { year: 'numeric' });



