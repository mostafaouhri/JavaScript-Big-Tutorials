// start  game button 
document.querySelector('.control-buttons span').onclick = function () {
    let name = prompt('What\'s Your Name ?');

    if (name === null || name === "") {
        document.querySelector('.name span').innerHTML = 'Unkown';
    } else {
        document.querySelector('.name span').innerHTML = name;
    };
    this.parentElement.remove();
};

// create the main variables
let duration = 1000;

let blocksContainer = document.querySelector('.Memory-Game-blocks');

let blocks = Array.from(blocksContainer.children);

let orderRange = [...Array(blocks.length).keys()];
console.log(orderRange);

// add the order css property
