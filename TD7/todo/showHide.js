'use strict'
/*
document.getElementById("showHelp").addEventListener('click', function(){
    this.classList.toggle("hide");
    document.getElementById("hideHelp").classList.toggle("hide");
    document.getElementById("hiddenContent").classList.toggle("hide");
})

document.getElementById("hideHelp").addEventListener('click', function(){
    this.classList.toggle("hide");
    document.getElementById("showHelp").classList.toggle("hide");
    document.getElementById("hiddenContent").classList.toggle("hide");
})*/


document.getElementById("showHelp").addEventListener('click', function () {
    document.getElementById("hiddenContent").classList.toggle("hide");
    this.innerText === "Aide" ? this.innerText = "Cacher"
        : this.innerText = "Aide";
});