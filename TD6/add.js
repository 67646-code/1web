"use strict";
let list = [];

function compute() {
    const answerTag = document.getElementById("pair/impair");
    const nb1 = Number(document.getElementById("nb1").value);
    if (nb1 % 2 === 0) {
        answerTag.textContent = "Pair";
    }
    else {
        answerTag.textContent = "Impair";
    }
}
document.getElementById("add").addEventListener("click", compute);

function count() {
    list = [];
    const answerTag = document.getElementById("list");
    const nb2 = Number(document.getElementById("nb2").value)

    if (nb2 <= 0) {
        answerTag.textContent = "Erreur, veillez choisir un nombre suppérieur à 1";
    }
    else {
        for (let i = 1; i <= nb2; i++) {
            list.push(i)
        }
        answerTag.textContent = list
    }

}

document.getElementById("count").addEventListener("click", count);

function shuffle() {
    const answerTag = document.getElementById("shuffleList");
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }
    answerTag.textContent = list;
}

document.getElementById("shuffle").addEventListener("click", shuffle);