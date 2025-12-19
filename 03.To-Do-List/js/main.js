/*
[1] => use sweet alert if input is empty (js plugin) [Done]
[2] => check if task is exist  [done somehow]
[3] => create delete all tasks button [Done]
[4] => create finish all tasks button [Done]
[5] => add tasks to the local storage [Done]
*/

// setting up variables 
let theInput = document.querySelector('.add-task input');
let addBtn = document.querySelector('.add-task .plus');
let tasksContainer = document.querySelector('.tasks-content');
let tasksCount = document.querySelector('.tasks-count span');
let completedTasks = document.querySelector('.completed-tasks span');
let task = document.getElementsByClassName('task');

// focus on input field
window.onload = function () {
    theInput.focus();

    // add tasks from local storage to window 

    if (localStorage.getItem('tasks') !== null && localStorage.getItem('tasks') !== '') {
        let arr = localStorage.getItem('tasks').split(',');
        createElements(arr);
    };

    createNoTasks();
};

// adding the task 
addBtn.onclick = function () {

    if (theInput.value.length === 0) {
        swal.fire({
            title: "No Value",
            icon: "error",
        });
    } else {

        // // [2] => check if task is exist
        function existOrNot() {
            if (task.length === 0) {
                return true;
            } else {
                for (let i = 0; i < task.length; i++) {
                    if (theInput.value === task[i].firstChild.textContent) {
                        return false;
                    };
                };
                return true;
            };
        };

        if (existOrNot()) {
            // remove no tasks msg 
            createNoTasks();

            // create span element 
            let mainSpan = document.createElement('span');
            let spanText = document.createTextNode(theInput.value);
            mainSpan.appendChild(spanText);
            mainSpan.className = 'task';

            // create delete element 
            let deleteBtn = document.createElement('span');
            let deleteBtnText = document.createTextNode("Delete");
            deleteBtn.appendChild(deleteBtnText);
            deleteBtn.className = 'delete';
            mainSpan.appendChild(deleteBtn);
            document.querySelector('.control').before(mainSpan);

            // empty the input 
            theInput.value = "";
            theInput.focus();
            calcTasks();
            addToLocaleStorage()
        } else {
            console.log('The task already exist !'); // add sweet alert here
            swal.fire({
                title: "The task already exist !",
                icon: "warning"
            });
        };
    };
};

document.addEventListener('click', function (e) {
    let tasks = document.querySelectorAll('.task');

    // delete task
    if (e.target.classList.contains('delete')) {
        e.target.parentElement.remove();
        createNoTasks();
        calcTasks();
    };

    // toggle class 'finished'
    if (e.target.classList.contains('task')) {
        e.target.classList.toggle('finished');
        calcTasks();
    };

    // toggle class 'finish-all'
    if (e.target.className === 'finish-all') {
        for (let i = 0; i < tasks.length; i++) {
            tasks[i].classList.toggle('finished');
        };
        calcTasks();
    };

    // delete all tasks
    if (e.target.className === 'delete-all') {
        for (let i = 0; i < tasks.length; i++) {
            tasks[i].remove();
        };
        createNoTasks();
        calcTasks();
    };
    addToLocaleStorage();
});

// create no tasks message
function createNoTasks() {
    if (tasksContainer.childElementCount === 1) {
        let msg = document.createElement('span');
        let msgtxt = document.createTextNode('No Tasks To Show');
        msg.append(msgtxt);
        msg.className = 'no-tasks-msg';
        tasksContainer.prepend(msg);
        // } else if (document.querySelector('.no-tasks-msg')) {
    } else if (document.body.contains(document.querySelector('.no-tasks-msg'))) {
        document.querySelector('.no-tasks-msg').remove();
    };
};

function calcTasks() {
    // calculate tasks 
    tasksCount.innerHTML = document.querySelectorAll('.tasks-content .task').length;

    // calculate completed tasks 
    completedTasks.innerHTML = document.querySelectorAll('.tasks-content .finished').length;
};
function addToLocaleStorage() {
    // add to local storage
    let tasksLocalStorage = [];
    for (let i = 0; i < task.length; i++) {
        tasksLocalStorage.push(task[i].firstChild.textContent)
    }
    localStorage.setItem('tasks', tasksLocalStorage);
}

// create elements for local storage 
function createElements(array) {
    for (let i = 0; i < array.length; i++) {
        // remove no tasks msg 
        createNoTasks();

        // create span element 
        let mainSpan = document.createElement('span');
        let spanText = document.createTextNode(array[i]);
        mainSpan.appendChild(spanText);
        mainSpan.className = 'task';

        // create delete element 
        let deleteBtn = document.createElement('span');
        let deleteBtnText = document.createTextNode("Delete");
        deleteBtn.appendChild(deleteBtnText);
        deleteBtn.className = 'delete';
        mainSpan.appendChild(deleteBtn);
        document.querySelector('.control').before(mainSpan);

        // empty the input 
        theInput.focus();
        calcTasks();
    };
};