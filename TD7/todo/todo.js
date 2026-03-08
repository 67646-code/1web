'use strict'
const savedData = localStorage.getItem("tasks");

if (savedData) {
    const taskToAdd = JSON.parse(savedData)
    for (let task of taskToAdd){
        add(task);
    }
}

function add(todo) {
    const itemElem = document.createElement("li");
    itemElem.textContent = todo;
    itemElem.addEventListener("click", function () {
        this.classList.toggle("done");
    });
    const listElem = document.getElementById("myTodoList");
    listElem.append(itemElem);
    document.getElementById("todoInput").value = ""
}

function addNew() {
    const userText = document.getElementById("todoInput").value
    return userText;
}

document.getElementById("todoTrigger").addEventListener('click', function () {
    const textToAdd = addNew();
    add(textToAdd)
    save();
});

document.getElementById("cleanTodoList").addEventListener('click', function () {
    const toClean = document.querySelectorAll(".done");
    for (const elementToClean of toClean) {
        elementToClean.remove();
    }
    save();
});

function save(){
    const tousLesLi = document.querySelectorAll("li");
    let tabOfTask = [];
    for (const element of tousLesLi){
        tabOfTask.push(element.innerText);
    }
    localStorage.setItem("tasks", JSON.stringify(tabOfTask));
}

document.getElementById("reset").addEventListener("click", function () {
    localStorage.removeItem("tasks");
});