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
    programming: ["php", 'js', 'go', 'Cpp', 'c', 'python', 'java'],
    movies: ['prestige', 'inception', 'parasite', 'interstellar', 'whiplash', "memento", 'coco', 'up'],
    people: ['musk', 'mostafa', 'osama', 'obama', 'trump'],
    countries: ['Morocco', 'Egypt', 'Usa', 'China', "Russia"],
};

// get random property
let allKeys = Object.keys(words);

let randomPropNumber = Math.floor(Math.random() * allKeys.length),
    randomPropName = allKeys[randomPropNumber],
    randomPropValue = words[randomPropName];

// console.log(randomValue);