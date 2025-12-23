const letters = 'abcdefghijklmnopqrstuvwxyz',
    lettersArray = Array.from(letters),
    lettersContainer = document.querySelector('.letters');

// generate letters

lettersArray.forEach(letter => {
    let span = document.createElement("span"),
        spanTxt = document.createTextNode(letter);
    span.append(spanTxt);
    span.className = 'letter-box';
    lettersContainer.append(span);
});

// Object of words + Categories
const words = {
    programming: ["php", 'js', 'go', 'cpp', 'C', 'python', 'java'],
    movies: ['prestige', 'inception', 'parasite', 'interstellar', 'whiplash', "memento", 'coco', 'up'],
    people: ['eloun musk', 'mostafa ouhri', 'osama elzero', 'hamid sar', 'donald trump'],
    countries: ['Morocco', 'Egypt', 'Usa', 'China', "Russia"],
};

// get random property & value
let allKeys = Object.keys(words);

let randomPropNumber = Math.floor(Math.random() * allKeys.length),
    randomPropName = allKeys[randomPropNumber],
    randomPropValues = words[randomPropName];

let randomValueNumber = Math.floor(Math.random() * randomPropValues.length),
    randomValueName = randomPropValues[randomValueNumber];

// set category info
document.querySelector('.game-info .category span').innerHTML = randomPropName;

// select letters guess element 
let lettersGuess = document.querySelector('.letters-guess'),
    letterAndSpace = Array.from(randomValueName.toLowerCase());

// create spans depened on word
letterAndSpace.forEach(letter => {
    let span = document.createElement('span');

    if (letter === ' ') {
        span.className = 'has-space';
    };

    lettersGuess.append(span);
});

// set wrong & success attempts
let wrongAttempts = 0;
let successAttempts = 0;

for (let i = 0; i < document.querySelectorAll('.letters-guess span').length; i++) {
    if (document.querySelectorAll('.letters-guess span')[i].classList.contains('has-space')) {
        successAttempts++;
    };
}

// select the draw element
let theDraw = document.querySelector('.hangman-draw');

// handle clicking on letters
document.addEventListener('click', (e) => {
    // set the Choose status
    let theStatus = false;

    if (e.target.className === 'letter-box') {
        e.target.classList.add('clicked');

        let letter = e.target.innerHTML;

        letterAndSpace.forEach((wordLetter, index) => {
            if (wordLetter === letter) {
                theStatus = true;
                document.querySelectorAll('.letters-guess span')[index].innerHTML = letter;
                successAttempts++;

                if (successAttempts === document.querySelectorAll('.letters-guess span').length) {
                    let str;
                    if (wrongAttempts < 4) {
                        str = 'The Best';
                    }
                    else if (wrongAttempts >= 4 && wrongAttempts < 7) {
                        str = 'Good';
                    }
                    if (wrongAttempts >= 7) {
                        str = 'Bad';
                    }

                    swal.fire({
                        title: "The task Completed",
                        text: "Your Are: " + str,
                        icon: "success",
                    });
                }
            };
        });
        // if letter is wrong 
        if (theStatus === false) {
            wrongAttempts++;

            // add class "wrong" to the draw element
            theDraw.classList.add(`wrong-${wrongAttempts}`);

            // play 'fail' sound 
            document.getElementById('fail').play();
            if (wrongAttempts === 8) {
                endGame();
                lettersContainer.classList.add('finished');
            };
        } else {
            // play 'success' sound 
            document.getElementById('success').play();
        };
    };
});

function endGame() {
    let div = document.createElement('div'),
        divText = document.createTextNode(`Game Over, The Word Is : ${randomValueName}`);

    div.append(divText);
    div.className = 'popup';

    document.body.appendChild(div);
};