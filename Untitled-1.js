// 🔵​ Convertisseur Euro -> Dirham (taux fixe = 10.8 MAD pour 1€)
function convertEuro() {
    let euro = document.getElementById("euro").value;
    let dirham = euro * 10.8;
    document.getElementById("mad").innerText = euro + "€ = " + dirham.toFixed(2) + " MAD";
}
// 🔵​ Calcul IMC
function calculIMC() {
    let poids = document.getElementById("poids").value;
    let taille = document.getElementById("taille").value; / 100; // conversion cm -> m
    let imc = poids / (taille * taille);
   
    let message = " Votre IMC est de " + imc.toFixed(1) + " ->";
    if (imc < 18.5) message += "Maigreur";
    else if (imc < 25) message += "normale";
    else if (imc < 30) message += "surpoids";
    else message += "obésité";

    document.getElementById("imc").innerText = message;
}
// 🔵​ Bloc-notes (stockage local)
function sauverNote() {
    let note = document.getElementById("note").value;
    localStorage.setItem("note", note);
    document.getElementById("saveMessage").innerText = "Note sauvegardées !";
}
// Charger notes sauvegardées
window.onload = function() {
    let savedNote = localStorage.getItem("note");
    if (saved) document.getElementById("note").value = savedNote;
};
