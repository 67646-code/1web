'use strict'
const tab = [1, 2, 3, 4, 7, 8, 9, 10, 23, 24, 31]

function tri(tableau){
    let listepair = [];
    let listeimpair =[];
    for (let i=0; i<tableau.length;i++){
        if (tableau[i] % 2==0){
            listepair.push(tableau[i]);
        }
        else{
            listeimpair.push(tableau[i]);
        }
    }
    let listeFinal = [];
    return listeFinal.concat(listepair, listeimpair);
}

console.log(tri(tab));