"use strict";
let list = [];

function count() {
    list = [];
    const answerTag = document.getElementById("shuffleList");
    const nb = Number(document.getElementById("nb2").value)

    if (nb <= 0) {
        answerTag.textContent = "Erreur, veillez choisir un nombre suppérieur à 1";
    }
    else {
        for (let i = 1; i <= nb; i++) {
            list.push(i)
        }
        shuffle();
        answerTag.textContent = list
    }

}

document.getElementById("shuffle").addEventListener("click", count);

function shuffle() {
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }
}