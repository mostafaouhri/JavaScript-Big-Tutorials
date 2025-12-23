// select Elements
let input = document.getElementById('input'),
    allSpans = document.querySelectorAll('.buttons span'),
    results = document.querySelector('.results > span');

allSpans.forEach(span => {
    span.addEventListener('click', (e) => {
        if (e.target.classList.contains('check')) {
            checkItem();
        } else if (e.target.classList.contains('add')) {
            addItem();
        } else if (e.target.classList.contains('delete')) {
            deleteItem();
        } else if (e.target.classList.contains('show')) {
            showItems();
        }
    });
});

function showMsg() {
    results.innerHTML = 'Input Can\'t be Empty';
};

function checkItem() {
    if (input.value !== '') {
        if (localStorage.getItem(input.value)) {
            results.innerHTML = `Found Local Storage Item Called: <span>${input.value}</span>`;
        } else {
            results.innerHTML = `No Local Storage Item With The Name: <span>${input.value}</span> Found`;
        }
    } else {
        showMsg();
    }
};

function addItem() {
    if (input.value !== '') {
        localStorage.setItem(input.value, 'Test');
        results.innerHTML = `Local Storage Item <span>${input.value}</span> Added`;
        input.value = '';
    } else {
        showMsg();
    }
};

function deleteItem() {
    if (input.value !== '') {
        if (localStorage.getItem(input.value)) {
            localStorage.removeItem(input.value);
            results.innerHTML = `Local Storage Item <span>${input.value}</span> Deleted `;
            input.value = '';
        } else {
            results.innerHTML = `No Local Storage Item With The Name <span>${input.value}</span> Found`;
        };
    } else {
        showMsg();
    };
};

function showItems() {
    if (localStorage.length) {
        results.innerHTML = '';
        // for (let i = 0; i < localStorage.length; i++) {
        //     console.log(localStorage.key(i))
        // };
        for (let [key, value] of Object.entries(localStorage)) {
            results.innerHTML += `<span class='keys'>${key} => ${value} </span>`
        };
    } else {
        results.innerHTML = 'Local Storage Is Empty';
    };
};
