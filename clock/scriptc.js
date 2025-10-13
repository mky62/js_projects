const deg = 6;
const hr = document.querySelector('#hr');
const mn = document.querySelector('#mn');
const sc = document.querySelector('#sc');
const countryTitle = document.querySelector('#country');

let timeZone = 'Asia/Kolkata'; // Default timezone

// ✅ Function to change time zone + highlight active button
function setZone(zone, btn) {
  timeZone = zone;

  // Map zones to country names
  const nameMap = {
    'Asia/Kolkata': 'India',
    'America/New_York': 'USA',
    'Asia/Tokyo': 'Japan',
    'Europe/London': 'UK'
  };
  countryTitle.textContent = nameMap[zone];

  // Highlight active button
  document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}

// ✅ Update clock every second
setInterval(() => {
  const now = new Date();

  // Convert to chosen timezone
  const options = {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  };

  const timeParts = new Intl.DateTimeFormat('en-US', options).formatToParts(now);

  const hours = parseInt(timeParts.find(p => p.type === 'hour').value);
  const minutes = parseInt(timeParts.find(p => p.type === 'minute').value);
  const seconds = parseInt(timeParts.find(p => p.type === 'second').value);

  // Rotate hands
  hr.style.transform = `rotateZ(${hours * 30 + minutes / 2}deg)`;
  mn.style.transform = `rotateZ(${minutes * deg}deg)`;
  sc.style.transform = `rotateZ(${seconds * deg}deg)`;
}, 1000);
