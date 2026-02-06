"use strict";
function compute() {
const nb1 = Number(document.getElementById("nb1").value);
const nb2 = Number(document.getElementById("nb2").value);
document.getElementById("produit").value = nb1 * nb2;
}
document.getElementById("mult").addEventListener("click", compute);