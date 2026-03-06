'use strict'


function add(todo){
    const itemElem = document.createElement("li");
    itemElem.textContent = todo;
    const listElem = document.getElementById("myTodoList");
    listElem.append(itemElem);
}

function addNew(){
    const elemId = document.getElementById("todoInput")
    let userText = elemId.textContent;
    return userText;
}