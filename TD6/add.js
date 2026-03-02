"use strict";
const answerTag = document.getElementById("pair/impair");

function compute() {
const nb1 = Number(document.getElementById("nb1").value);
    if (nb1 %2===0){
        answerTag.textContent = "Pair";
}
    else{
        answerTag.textContent = "Impair";
    }
}
document.getElementById("add").addEventListener("click", compute);