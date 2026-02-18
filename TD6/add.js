"use strict";
const answerTag = document.getElementById("pair/impair");
const nb1 = Number(document.getElementById("nb1").value);

function compute() {
    if (nb1 %2==0){
        answerTag.textContent = "Pair";
}
    else{
        answerTag.textContent = "impair";
    }
}
document.getElementById("add").addEventListener("click", compute);