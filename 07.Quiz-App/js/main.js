fetch('js/questions.json')
    .then((response) => {
        return response.json();
    })
    .then((n) => {
        console.log(n);
    })