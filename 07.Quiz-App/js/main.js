let questionsCount = document.querySelectorAll('.info .count span');
let bullets = document.querySelectorAll('.bullets .spans span');

// fetch('js/questions.json')
//     .then((response) => {
//         return response.json();
//     })
//     .then((response) => {
//         questionsCount[0].innerHTML = 1;
//         questionsCount[1].innerHTML = `/${response.length}`
//     });

function getQuestions() {
    let request = new XMLHttpRequest();

    request.onreadystatechange = function () {
        if (this.readyState === 4 && this.status === 200) {
            let questionsObject = JSON.parse(this.responseText);
            questionsCount[0].innerHTML = 1;
            questionsCount[1].innerHTML = `/${questionsObject.length}`
            createBullets(questionsObject.length);
        };
    };

    request.open("get", "js/questions.json", true);
    request.send();
}
function createBullets(num) {
    // make Number of bullets like Number of questionsCount
    for (let i = 0; i < num; i++) {
        let span = document.createElement('span');
        if (i === 0) {
            span.className = 'active';
        };
        document.querySelector('.bullets .spans').append(span);
    }
}
getQuestions();