// Exercice 8 - Mon premier JavaScript

// ---------- 1. Le compteur ----------

// Une variable qui garde le nombre en memoire
let nombre = 0;

// On recupere les elements de la page grace a leur id
const affichage = document.getElementById("compteur");
const boutonPlus = document.getElementById("plus");
const boutonMoins = document.getElementById("moins");
const boutonZero = document.getElementById("zero");

// Une fonction qui met a jour le nombre affiche
function afficherNombre() {
    affichage.textContent = nombre;

    // Le nombre devient rouge s'il est negatif
    if (nombre < 0) {
        affichage.style.color = "crimson";
    } else {
        affichage.style.color = "";
    }
}

// Quand on clique sur un bouton, on change la variable puis on affiche
boutonPlus.addEventListener("click", function () {
    nombre = nombre + 1;
    afficherNombre();
});

boutonMoins.addEventListener("click", function () {
    nombre = nombre - 1;
    afficherNombre();
});

boutonZero.addEventListener("click", function () {
    nombre = 0;
    afficherNombre();
});


// ---------- 2. Dire bonjour ----------

const champPrenom = document.getElementById("prenom");
const boutonBonjour = document.getElementById("bouton-bonjour");
const message = document.getElementById("message");

boutonBonjour.addEventListener("click", function () {
    // .value donne ce que l'utilisateur a ecrit dans le champ
    const prenom = champPrenom.value;

    if (prenom === "") {
        message.textContent = "Tu as oublié d'écrire ton prénom !";
    } else {
        message.textContent = "Bonjour " + prenom + ", bienvenue sur mon site !";
    }
});


// ---------- 3. Afficher / cacher ----------

const boutonSecret = document.getElementById("bouton-secret");
const secret = document.getElementById("secret");

boutonSecret.addEventListener("click", function () {
    // toggle ajoute la classe "cache" si elle n'y est pas, et l'enleve si elle y est
    secret.classList.toggle("cache");

    // On change aussi le texte du bouton
    if (secret.classList.contains("cache")) {
        boutonSecret.textContent = "Afficher le secret";
    } else {
        boutonSecret.textContent = "Cacher le secret";
    }
});


// ---------- 4. Couleur au hasard ----------

const carre = document.getElementById("carre");
const boutonCouleur = document.getElementById("bouton-couleur");
const codeCouleur = document.getElementById("code-couleur");

// Une liste de couleurs (un tableau)
const couleurs = ["#00adb5", "#e84545", "#f9a826", "#6a2c70", "#3f72af", "#2ecc71"];

boutonCouleur.addEventListener("click", function () {
    // Math.random() donne un nombre au hasard, Math.floor() l'arrondit
    // La boucle recommence tant qu'on tombe sur la meme couleur qu'avant
    let couleur = codeCouleur.textContent;
    while (couleur === codeCouleur.textContent) {
        const index = Math.floor(Math.random() * couleurs.length);
        couleur = couleurs[index];
    }

    carre.style.backgroundColor = couleur;
    codeCouleur.textContent = couleur;
});


// ---------- Bonus : le mode sombre ----------

const boutonTheme = document.getElementById("bouton-theme");

boutonTheme.addEventListener("click", function () {
    document.body.classList.toggle("sombre");

    if (document.body.classList.contains("sombre")) {
        boutonTheme.textContent = "Mode clair";
    } else {
        boutonTheme.textContent = "Mode sombre";
    }
});
