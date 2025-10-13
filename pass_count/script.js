let total = document.getElementById('count');

let buttonhissab = document.getElementById('hissab');

// Load the saved value from localStorage, or start at 0
let count = localStorage.getItem("counterValue");
count = count ? parseInt(count) : 0;

// Display the current count on page load
total.innerText = count;


function reset(){
  localStorage.removeItem("counterValue");
  count = 0;
  total.innerText = count;
  
}

const incp = function() {  
  count += 1;
  total.innerText = count;
  localStorage.setItem("counterValue", count);
}

buttonhissab.addEventListener('click', incp);