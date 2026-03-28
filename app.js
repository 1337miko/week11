const myShoppingList = ['Apples', 'Bananas', 'milk', 'cookies'];
const btn = document.querySelector('button');
const myList = document.querySelector('.shoppingList');

btn.addEventListener('click', () => {

    myList.innerHTML = '';

    for(let i = 0; i < myShoppingList.length; i++) {
        let listElement = document.createElement('li');
        listElement.innerText = myShoppingList[i];
        myList.appendChild(listElement);
    }
});