"use strict";
function go() {
    const answerTag = document.getElementById("answer");
    answerTag.textContent = "hello";
}
document.getElementById("btn-go").addEventListener("click", go);