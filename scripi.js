// 1. Indicateur de défilement de lecture fluide
window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("scrollBar").style.width = scrolled + "%";
});

// 2. Générateur automatique de pensées Data/Santé
const quotes = [
    { text: "Le but n'est pas d'avoir plus de données, mais de mieux les comprendre.", author: "Anonyme" },
    { text: "Sans statistiques, la santé publique avance à l'aveugle.", author: "Indicateur Sanitaire" },
    { text: "Les données bien analysées sont la boussole de la médecine moderne.", author: "Data Analyst" }
];
const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
document.getElementById('quote-text').textContent = `"${randomQuote.text}"`;
document.getElementById('quote-author').textContent = randomQuote.author;

// 3. Soumission du formulaire sans alertes intrusives
document.getElementById('cvForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('name').value;
    
    // Remplacement du bouton par un message texte fluide de succès
    const form = document.getElementById('cvForm');
    form.innerHTML = `<p style="color: var(--accent-color); font-weight: 600; padding: 10px 0;">Merci ${nameInput}, votre message a été simulé avec succès !</p>`;
});