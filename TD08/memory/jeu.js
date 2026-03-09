'use strict'

const game ={
    level : 1,
    sequence : [],
    step: 0,
}

document.getElementById("startButton").addEventListener('click',function(){
    this.remove();
    display();
})

function display(){
    const parent = document.getElementById('gameText');
    const item = document.createElement('P');
    item.textContent = `Welcome to level ${game.level}`
    parent.append(item);
    for (let lvl of game.level){
        createButton();
    }
}

function createButton(){
    const parent = document.getElementById('ButtonGame')
    let button = document.createElement('BUTTON');
    button.textContent = `Hello`;    
    parent.append(button);
}

/*
function startGame(){

}

function run(){

}

function addLevel(){

}

function addStep(){

}

function save(){
    
} */