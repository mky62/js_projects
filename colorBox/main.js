// const rect = document.getElementById('rect');

// rect.addEventListener('mousemove', (e) => {
//   const bounds = rect.getBoundingClientRect();

//   // X and Y positions inside the rectangle
//   const x = e.clientX - bounds.left;
//   const y = e.clientY - bounds.top;

//   const percentX = x / bounds.width;  // 0 to 1
//   const percentY = y / bounds.height; // 0 to 1

//   // RGB values:
//   const r = Math.round(255 * (1 - percentX));       // Red decreases left → right
//   const g = Math.round(255 * percentX);             // Green increases left → right
//   const b = Math.round(255 * percentY);             // Blue increases top → bottom

//   rect.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
// });

// rect.addEventListener('mouseleave', () => {
//   rect.style.backgroundColor = 'white'; // Reset when mouse leaves
// });

//second code
// const rect = document.getElementById('rect');

// rect.addEventListener('mousemove', (e) => {
//   const bounds = rect.getBoundingClientRect();
//   const x = e.clientX - bounds.left; // Mouse X inside rectangle

//   if (x < bounds.width / 2) {
//     rect.style.backgroundColor = 'red';
//   } else {
//     rect.style.backgroundColor = 'green';
//   }
// });

// rect.addEventListener('mouseleave', () => {
//   rect.style.backgroundColor = 'white'; // Reset color when mouse leaves
// });


// third code

const rect = document.getElementById('rect');
const rgbText = document.getElementById('rgbText');

rect.addEventListener('mousemove', (e) => {
  const bounds = rect.getBoundingClientRect();
  const x = e.clientX - bounds.left;
  const percentX = x / bounds.width;

  const r = Math.round(255 * (1 - percentX));
  const g = 0;
  const b = Math.round(255 * percentX);

  const color = `rgb(${r}, ${g}, ${b})`;
  rect.style.backgroundColor = color;
  rgbText.textContent = color;
});

rect.addEventListener('mouseleave', () => {
  rect.style.backgroundColor = 'white';
  rgbText.textContent = ''; // Clear text
});
