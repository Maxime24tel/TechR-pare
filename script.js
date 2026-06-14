// Panier
let cart = [];

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function addToCart(productName, price) {
    const item = {
        id: Date.now(),
        name: productName,
        price: price,
        quantity: 1
    };

    // Vérifier si le produit est déjà dans le panier
    const existingItem = cart.find(p => p.name === productName);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push(item);
    }

    updateCart();
    alert(`${productName} a été ajouté au panier!`);
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    cartCount.textContent = cart.length;
    cartItems.innerHTML = '';

    let total = 0;

    cart.forEach(item => {
        const li = document.createElement('li');
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        li.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <span>${itemTotal.toFixed(2)}€</span>
        `;
        cartItems.appendChild(li);
    });

    cartTotal.textContent = total.toFixed(2) + '€';
}

function checkout() {
    if (cart.length === 0) {
        alert('Votre panier est vide!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Montant total: ${total.toFixed(2)}€\n\nRedirection vers le paiement...`);

    // Ici on peut ajouter une intégration avec un système de paiement
    // Stripe, PayPal, etc.
}

// Gestion du formulaire de réservation
document.getElementById('reservationForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = {
        nom: document.getElementById('nom').value,
        email: document.getElementById('email').value,
        telephone: document.getElementById('telephone').value,
        modele: document.getElementById('modele').value,
        service: document.getElementById('service').value,
        date: document.getElementById('date').value,
        heure: document.getElementById('heure').value,
        description: document.getElementById('description').value
    };

    // Validation simple
    if (!formData.nom || !formData.email || !formData.telephone) {
        alert('Veuillez remplir tous les champs obligatoires!');
        return;
    }

    // Sauvegarder la réservation (en production, envoyer au serveur)
    console.log('Réservation:', formData);

    // Simuler l'envoi
    alert(`Merci ${formData.nom}!\nVotre réservation pour ${formData.modele} a été reçue.\nNous vous contacterons à ${formData.email} pour confirmer.`);

    // Réinitialiser le formulaire
    this.reset();
});

// Initialiser le panier au chargement
window.addEventListener('load', function() {
    updateCart();
});