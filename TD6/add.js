"use strict";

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
    const answerTag = document.getElementById("list");
    const nb2 = Number(document.getElementById("nb2").value)
    const list = new Array()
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