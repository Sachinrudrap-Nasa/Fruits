const fruitinput = document.getElementById('fruitNameInput');
const item1 = document.getElementById('fruitItem1');
const item2 = document.getElementById('fruitItem2');
const item3 = document.getElementById('fruitItem3');
const item4 = document.getElementById('fruitItem4');
const item5 = document.getElementById('fruitItem5');
const item6 = document.getElementById('fruitItem6');
const item7 = document.getElementById('fruitItem7');
const item8 = document.getElementById('fruitItem8');
const item9 = document.getElementById('fruitItem9');
const item10 = document.getElementById('fruitItem10');
const clearFruitsButton = document.getElementById('clearFruitsButton');
const checkoutButton = document.getElementById('checkoutButton');
function addFruit() {
	const fruitName = fruitinput.value.trim();
	if (fruitName === '') {
		alert('Please enter a fruit name.');
		return;
	}
	if (item1.textContent === '') {
		item1.textContent = fruitName;
	}
	else if (item2.textContent === '') {
		item2.textContent = fruitName;
	}
	else if (item3.textContent === '') {
		item3.textContent = fruitName;
	}
	else if (item4.textContent === '') {
		item4.textContent = fruitName;
	}
	else if (item5.textContent === '') {
		item5.textContent = fruitName;
	}
	else if (item6.textContent === '') {
		item6.textContent = fruitName;
	}
	else if (item7.textContent === '') {
		item7.textContent = fruitName;
	}
	else if (item8.textContent === '') {
		item8.textContent = fruitName;
	}
	else if (item9.textContent === '') {
		item9.textContent = fruitName;
	}
	else if (item10.textContent === '') {
		item10.textContent = fruitName;
	}
	else {
		alert('Fruit list is full.');
	}
	fruitinput.value = '';
}

function clearFruits() {
	item1.textContent = '';
	item2.textContent = '';
	item3.textContent = '';
	item4.textContent = '';
	item5.textContent = '';
	item6.textContent = '';
	item7.textContent = '';
	item8.textContent = '';
	item9.textContent = '';
	item10.textContent = '';
}

function checkoutFruits() {
	alert('Fruits checked out!');
	clearFruits();
}