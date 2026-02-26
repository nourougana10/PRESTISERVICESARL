/**
 * PRESTISERVICE SARL - Script Dynamique
 */

// 1. Données des Services (Utilisées pour la recherche instantanée)
const servicesData = [
    { title: "Génie Civil & BTP", category: "Construction", icon: "fa-trowel-bricks" },
    { title: "Assainissement & Vidange", category: "Environnement", icon: "fa-droplet-slash" },
    { title: "Transport & Logistique", category: "Transport", icon: "fa-truck-fast" },
    { title: "Location d'Engins", category: "Logistique", icon: "fa-tractor" },
    { title: "Hydraulique & Forage", category: "Eau", icon: "fa-faucet" },
    { title: "Commerce Général", category: "Vente", icon: "fa-cart-shopping" },
    { title: "Gestion des Déchets", category: "Environnement", icon: "fa-recycle" },
    { title: "Équipement Biomédical", category: "Santé", icon: "fa-microscope" },
    { title: "Fournitures de Bureau", category: "Professionnel", icon: "fa-print" }
];

// 2. Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    
    // --- GESTION DE LA RECHERCHE ---
    const searchInput = document.getElementById('searchInput');
    const servicesGrid = document.getElementById('servicesGrid');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.service-card');
            
            cards.forEach(card => {
                const title = card.querySelector('h3').innerText.toLowerCase();
                if (title.includes(term)) {
                    card.style.display = "flex";
                    card.style.opacity = "1";
                } else {
                    card.style.display = "none";
                    card.style.opacity = "0";
                }
            });
        });
    }

    // --- ANIMATION DU MENU AU DÉFILEMENT (STICKY NAV) ---
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.background = "rgba(255, 255, 255, 0.98)";
            nav.style.padding = "10px 5%";
            nav.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)";
        } else {
            nav.style.background = "#ffffff";
            nav.style.padding = "15px 5%";
            nav.style.boxShadow = "none";
        }
    });

    // --- VALIDATION DU FORMULAIRE DE DEVIS ---
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            const phone = contactForm.querySelector('input[name="telephone"]').value;
            
            // Vérification basique du numéro (ex: doit avoir au moins 10 chiffres)
            if (phone.length < 8) {
                e.preventDefault();
                alert("Veuillez entrer un numéro de téléphone valide pour que Prestiservice puisse vous recontacter.");
            } else {
                // Effet visuel pendant l'envoi
                const btn = contactForm.querySelector('button');
                btn.innerText = "Envoi en cours...";
                btn.style.opacity = "0.7";
            }
        });
    }

    // --- EFFET DE COMPTEUR POUR LES STATISTIQUES ---
    const stats = document.querySelectorAll('.stat-item h2');
    const animateStats = () => {
        stats.forEach(stat => {
            const target = parseInt(stat.innerText);
            let count = 0;
            const updateCount = ()