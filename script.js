const fruitinput = document.getElementById('fruitNameInput');
const clearFruitsButton = document.getElementById('clearFruitsButton');
const checkoutButton = document.getElementById('checkoutButton');
const fruitlist = document.getElementById('fruitList');
const listItems = fruitlist.createElement('li');
function addFruit(text) {
    if (text === '') {
		alert('Please enter a fruit name.');
		return;
	}
    const li = document.createElement('li');
    li.textContent = text;   // You can also use appendChild + createTextNode
    fruitlist.appendChild(li);
	fruitinput.value = '';
}


function clearFruits() {
	while (fruitlist.firstChild) {
		fruitlist.removeChild(fruitlist.firstChild);
	}
}

function checkoutFruits() {
	alert('Fruits checked out!');
	clearFruits();
}