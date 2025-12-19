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