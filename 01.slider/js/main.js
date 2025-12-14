// get slider items | array.from [Esc6 Feature]
let sliderImages = Array.from(document.querySelectorAll('.slider-container img'));

// get number of slides 
let numberOfSlides = sliderImages.length;

// set current slide 
let currentSlide = 1;

// slide number element  
let slideNumberElement = document.getElementById('slider-number');

// previous & next buttons
let previousBtn = document.getElementById('prev');
let nextBtn = document.getElementById('next');

// handle click on previous & next buttons 
nextBtn.onclick = nextSlide;
previousBtn.onclick = previousSlide;

// create the main ul element 
let ul = document.createElement('ul');

// set id on created ul element 
ul.setAttribute('id', 'pagination-ul');

// create the li 
for (let i = 0; i < numberOfSlides; i++) {
    let li = document.createElement('li');
    // set custom attribute
    li.setAttribute('data-index', i + 1)
    // set item content 
    li.appendChild(document.createTextNode(i + 1));
    // append li to the main ul list
    ul.appendChild(li);
};

// add the created ul to the page
let indicators = document.getElementById('indicators');
indicators.appendChild(ul);
let paginationBullets = Array.from(document.querySelectorAll('#pagination-ul li'));

// loop through all bullets items  
for (let i = 0; i < paginationBullets.length; i++) {
    paginationBullets[i].onclick = function () {
        currentSlide = +(this.getAttribute('data-index'));
        theChecker();
    };
};

// trigger the checker function 
theChecker();

// previous slide function 
function previousSlide() {
    if (previousBtn.classList.contains('disabled')) {
        return true;
    } else {
        currentSlide--;
        theChecker();
    };
};

// next slide function 
function nextSlide() {
    if (nextBtn.classList.contains('disabled')) {
        return true;
    } else {
        currentSlide++;
        theChecker();
    };
};

// create the checker function
function theChecker() {
    // remove all active class 
    removeActiveClass();

    // set the slide number
    slideNumberElement.textContent = 'Slide #' + (currentSlide) + " of " + (numberOfSlides);

    // set active class on current slide 
    sliderImages[currentSlide - 1].classList.add('active');

    // set active class on current pagination item 
    ul.children[currentSlide - 1].classList.add('active');

    // check if current slide is the first
    if (currentSlide === 1) {
        previousBtn.classList.add('disabled');
    } else {
        previousBtn.classList.remove('disabled');
    };

    if (currentSlide === numberOfSlides) {
        nextBtn.classList.add('disabled');
    } else {
        nextBtn.classList.remove('disabled');
    };

};

// remove all active class from imgs & pagination bullets 
function removeActiveClass() {
    // loop through imgs 
    sliderImages.forEach((ele) => {
        ele.classList.remove('active');
    });

    // loop through pagination bullets  
    paginationBullets.forEach((ele) => {
        ele.classList.remove('active');
    });
};