let questionsCount = document.querySelector('.info .count span');
let bullets = document.querySelectorAll('.bullets .spans span');
let nextButton = document.querySelector('.movement button.next');
let questionContainer = document.getElementsByClassName('question')[0];
let answersContainer = document.getElementsByClassName('answers')[0];
let next = document.querySelector('.next');
let results = document.querySelector('.results');
let resultFirstSpan = document.querySelector('.results>span:first-child');
let resultLastSpan = document.querySelector('.results>span:last-child');
let countdown = document.querySelector('.bullets .countdown');
let points = document.querySelector('.info .points');


getQuestions();

// set option 
let right = 0;
let currentIndex = 0;
let countdownInterval;

function getQuestions() {
    let request = new XMLHttpRequest();

    request.onreadystatechange = function () {
        if (this.readyState === 4 && this.status === 200) {
            let questionsObject = JSON.parse(this.responseText);
            questionsCount.innerHTML = `1/${questionsObject.length}`;
            createBullets(questionsObject.length);
            addQuestionsData(questionsObject[currentIndex], questionsObject.length);
            countdownTimer(5, questionsObject.length);


            // click on Next button 
            next.onclick = function () {
                // increase Index
                currentIndex++;

                // change Questions Count status 
                if (currentIndex <= questionsObject.length) {
                    questionsCount.innerHTML = `${currentIndex + 1}/${questionsObject.length}`;
                };

                // Right Answer
                if (currentIndex < questionsObject.length) {
                    let theRightAnswer = questionsObject[currentIndex - 1].rightAnswer

                    // check the answer
                    checkAnswers(theRightAnswer, questionsObject.length);
                };

                if (currentIndex <= questionsObject.length) {
                    // remove Questions Data 
                    removeQuestionsData(questionsObject.length);
                };

                if (currentIndex < questionsObject.length) {
                    // add Questions Data 
                    addQuestionsData(questionsObject[currentIndex], questionsObject.length);

                    // change .Active in Bullets
                    handleActiveBullets();
                };

                // countdown Timer;
                clearInterval(countdownInterval);
                countdownTimer(5, questionsObject.length);

                // show results 
                showResults(questionsObject.length);
            };
        };
    };

    request.open("get", "js/questions.json", true);
    request.send();
};

function createBullets(count) {
    // make Number of bullets like Number of questionsCount
    for (let i = 0; i < count; i++) {
        let span = document.createElement('span');
        if (i === 0) {
            span.className = 'active';
        };
        document.querySelector('.bullets .spans').append(span);
    };
};

function addQuestionsData(obj, count) {
    // add question
    let h1 = document.createElement('h1'),
        h1Text = document.createTextNode(obj.title);
    h1.appendChild(h1Text);
    questionContainer.append(h1);

    // add answers 
    for (let i = 1; i < 4; i++) {
        let divAnswer = document.createElement('div');
        divAnswer.className = 'answer';
        answersContainer.appendChild(divAnswer)

        // add inputs 
        let inputRadio = document.createElement('input');
        inputRadio.type = 'radio';
        inputRadio.id = `answer-${i}`;
        inputRadio.name = "questions";
        inputRadio.dataset.answer = obj[`answer${i}`];
        if (i === 1) {
            // inputRadio.setAttribute("checked", '');
            inputRadio.checked = true;
        };
        divAnswer.appendChild(inputRadio);

        // add labels
        let label = document.createElement('label'),
            labelText = document.createTextNode(obj[`answer${i}`]);
        label.appendChild(labelText);
        // label.setAttribute('for', `answer-${i}`);
        label.htmlFor = `answer-${i}`;
        divAnswer.appendChild(label);
    };
};

function checkAnswers(TheRightAnswer) {
    let answers = document.getElementsByName('questions');

    for (let i = 0; i < answers.length; i++) {
        if (answers[i].checked) {
            if (TheRightAnswer === answers[i].dataset.answer) {
                right++;
                break;
            } else {
                break;
            };
        };
    };
};

function removeQuestionsData(count) {
    document.querySelector('.question h1').remove();
    for (let i = 0; i < 3; i++) {
        document.querySelectorAll('.answer')[0].remove();
    };
};

// change active class for Bullets 
function handleActiveBullets() {
    let Bullet = document.querySelectorAll('.spans span');
    Bullet[currentIndex].classList.add('active');
};

// show results 
function showResults(count) {
    points.innerHTML = right < 10 ? `0${right} Points` : `${right} Points`;
    if (currentIndex === count) {
        questionContainer.remove();
        answersContainer.remove();
        nextButton.remove();
        document.querySelector('.bullets').remove();
        if (right < (count / 2)) {

            resultFirstSpan.className = 'bad';
            resultLastSpan.className = 'bad';
            resultFirstSpan.innerHTML = 'Very Bad, Try again';

        } else if (right >= (count / 2) && right < (count / 100 * 80)) {

            resultFirstSpan.className = 'good';
            resultLastSpan.className = 'good';
            resultFirstSpan.innerHTML = 'Good, Nice Job';

        } else if (right >= (count / 100 * 80)) {

            resultFirstSpan.className = 'perfect';
            resultLastSpan.className = 'perfect';
            resultFirstSpan.innerHTML = 'Perfect, You\'re Amazing';

        };
        resultLastSpan.innerHTML = `${right}/${count}`;
        results.style.display = 'block';
        results.style.padding = '40px';
        results.style.backgroundColor = 'white';
        results.style.margin = '10px auto 0';
        results.style.textAlign = 'center';
    };
};

// countdown timer
function countdownTimer(duration, count) {
    if (currentIndex < count) {
        let minutes, seconds;
        countdownInterval = setInterval(function () {
            minutes = parseInt(duration / 60);
            seconds = parseInt(duration % 60);

            minutes = minutes < 10 ? `0${minutes}` : minutes;
            seconds = seconds < 10 ? `0${seconds}` : seconds;

            countdown.innerHTML = `${minutes}:${seconds}`;

            if (--duration < 0) {
                clearInterval(countdownInterval);
                nextButton.click();
            };

        }, 1000);
    };
};