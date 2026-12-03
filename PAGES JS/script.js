// 1. Filtrer les voitures sur la page d'accueil (Catégorie : Tous, Citadine, SUV, Utilitaire)
function filtrerVoitures() {
    let choix = document.getElementById("filtreCategorie").value;
    let cartes = document.getElementsByClassName("carte-item");

    for (let i = 0; i < cartes.length; i++) {
        let categorie = cartes[i].getAttribute("data-categorie");
        if (choix === "tous" || categorie === choix) {
            cartes[i].style.display = "block";
        } else {
            cartes[i].style.display = "none";
        }
    }
}

// 2. Changer l'image principale dans le profil d'une voiture (DOM setAttribute)
function changerImage(nouvelleSource) {
    let grandeImage = document.getElementById("imagePrincipale");
    if (grandeImage) {
        grandeImage.setAttribute("src", nouvelleSource);
    }
}

// 3. Pré-remplir le modèle de voiture si on vient du bouton "Commander" d'une fiche
function chargerModeleDepuisURL() {
    let selectModele = document.getElementById("modele");
    if (!selectModele) return;

    // Récupère ?voiture=... dans l'URL
    let params = new URLSearchParams(window.location.search);
    let voiture = params.get("voiture");
    if (voiture) {
        selectModele.value = voiture;
    }
    calculerTotal();
}

// 4. Calculer dynamiquement le prix total dans le formulaire de commande
function calculerTotal() {
    let selectModele = document.getElementById("modele");
    let zonePrix = document.getElementById("prixTotal");
    if (!selectModele || !zonePrix) return;

    let prixBase = 0;
    switch (selectModele.value) {
        case "Golf 8":
            prixBase = 118000;
            break;
        case "Tiguan":
            prixBase = 165000;
            break;
        case "Virtus":
            prixBase = 89000;
            break;
        case "Amarok":
            prixBase = 195000;
            break;
        case "Caddy Cargo":
            prixBase = 78000;
            break;
        default:
            prixBase = 0;
    }

    // Ajout des options cochées (checkbox)
    let options = document.getElementsByName("options");
    let totalOptions = 0;
    for (let i = 0; i < options.length; i++) {
        if (options[i].checked === true) {
            totalOptions += Number(options[i].value);
        }
    }

    let total = prixBase + totalOptions;
    zonePrix.innerText = total.toLocaleString("fr-TN") + " DT";
}

// 5. Validation complète du formulaire de commande
function validerCommande(event) {
    event.preventDefault(); // Empêche le rechargement de la page

    let nom = document.getElementById("nom").value.trim();
    let cin = document.getElementById("cin").value.trim();
    let tel = document.getElementById("telephone").value.trim();
    let email = document.getElementById("email").value.trim();
    let modele = document.getElementById("modele").value;
    let zoneErreur = document.getElementById("erreursFormulaire");
    let zoneSucces = document.getElementById("succesFormulaire");

    zoneErreur.innerHTML = "";
    zoneSucces.innerHTML = "";

    // Vérifications simples (Conditions if/else)
    if (nom.length < 3) {
        zoneErreur.innerText = "Erreur : Veuillez saisir votre nom complet (minimum 3 caractères).";
        return false;
    }
    if (cin.length !== 8 || isNaN(cin)) {
        zoneErreur.innerText = "Erreur : Le numéro CIN doit contenir exactement 8 chiffres.";
        return false;
    }
    if (tel.length !== 8 || isNaN(tel)) {
        zoneErreur.innerText = "Erreur : Le numéro de téléphone tunisien doit contenir 8 chiffres.";
        return false;
    }
    if (email.indexOf("@") === -1) {
        zoneErreur.innerText = "Erreur : Veuillez saisir une adresse e-mail valide.";
        return false;
    }
    if (modele === "") {
        zoneErreur.innerText = "Erreur : Veuillez sélectionner un modèle Volkswagen.";
        return false;
    }

    // Confirmation utilisateur
    let confirmation = confirm("Confirmez-vous la commande de votre Volkswagen " + modele + " ?");
    if (confirmation) {
        let total = document.getElementById("prixTotal").innerText;
        zoneSucces.innerHTML = "<strong>Félicitations " + nom + " !</strong> Votre demande de commande pour la <strong>Volkswagen " + modele + "</strong> (Montant estimé : " + total + ") a bien été enregistrée. Un conseiller vous contactera au " + tel + ".";
        document.getElementById("formCommande").reset();
        calculerTotal();
    }
    return true;
}