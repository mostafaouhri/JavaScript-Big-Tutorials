// start  game button 
document.querySelector('.control-buttons span').onclick = function () {
    let name = prompt('What\'s Your Name ?');

    if (name === null || name === "") {
        document.querySelector('.name span').innerHTML = 'Unkown';
    } else {
        document.querySelector('.name span').innerHTML = name;
    };
    this.parentElement.remove();
    document.getElementById('bg-music').play();
};

// create the main variables
let duration = 1000;

let blocksContainer = document.querySelector('.Memory-Game-blocks');

let blocks = Array.from(blocksContainer.children);

let orderRange = [...Array(blocks.length).keys()];

shuffle(orderRange);

blocks.forEach((block, index) => {
    // add the order css property to game block
    block.style.order = orderRange[index];

    // add click event
    block.addEventListener('click', function () {
        // trigger the flip function 
        flipBlock(block);
    });

});

// flip block function 
function flipBlock(selectedBlock) {
    // add class is-flipped
    selectedBlock.classList.add('is-flipped');

    // collect all flipped cards 
    let allFlippedBlocks = blocks.filter(flipedBlock => flipedBlock.classList.contains('is-flipped'));

    // if there is two selected blocks
    if (allFlippedBlocks.length === 2) {
        // stop clicking function
        stopclicking();

        // check matched block function
        matching(allFlippedBlocks[0], allFlippedBlocks[1]);
    };

};

// check matched block function
function matching(firstBlock, secBlock) {
    let tries = document.querySelector('.tries span');
    if (firstBlock.dataset.img === secBlock.dataset.img) {
        firstBlock.classList.remove('is-flipped');
        secBlock.classList.remove('is-flipped');

        firstBlock.classList.add('has-match');
        secBlock.classList.add('has-match');
        document.getElementById('success').play();

    } else {
        tries.innerHTML = +(tries.innerHTML) + 1;
        console.log(tries.innerHTML)

        setTimeout(() => {
            firstBlock.classList.remove('is-flipped');
            secBlock.classList.remove('is-flipped');
        }, duration)

        document.getElementById('fail').play();
    };
};

// stop clicking function
function stopclicking() {
    blocksContainer.classList.add('no-click');
    setTimeout(_ => {
        blocksContainer.classList.remove('no-click');
    }, duration);
};

// shuffle  function 
function shuffle(array) {
    let current = array.length;
    let temp, random;

    while (current > 0) {
        // get random number 
        random = Math.floor(Math.random() * current);

        // Decrease length by one
        current--;

        // [1] save current element in stash
        temp = array[current];

        // [2] current element = random element
        array[current] = array[random];

        // [1] random element = get element from stash
        array[random] = temp;
    };
    return array;
};

//  add timer
//  using local storge multiplayers
// add more blocks
// use js to add more blocks dynamicly (80 block)