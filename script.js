const API_URL = "http://localhost:5000/api";

const skinRecs = {
    dry: { title: "Dry & Dehydrated", products: ["Gentle Milk Cleanser", "Polyglutamic Acid", "Ceramide Barrier Cream"] },
    oily: { title: "Oily & Acne-Prone", products: ["Salicylic Acid Wash", "Niacinamide 10%", "Lightweight Gel-Cream"] },
    combination: { title: "Combination Skin", products: ["Balanced Gel Cleanser", "Hyaluronic Acid", "Daily SPF 50"] }
};

const questions = [
    { q: "How does your skin feel 2 hours after washing?", a: [{t:"Tight/Rough", v:"dry"}, {t:"Greasy/Shiny", v:"oily"}, {t:"Oily only in T-Zone", v:"combination"}] }
];

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}

function toggleAuth(type) {
    document.getElementById('loginForm').classList.toggle('hidden', type !== 'login');
    document.getElementById('signupForm').classList.toggle('hidden', type !== 'signup');
}

// SIGNUP
document.getElementById('signupForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            name: document.getElementById('sName').value,
            email: document.getElementById('sEmail').value,
            password: document.getElementById('sPass').value
        })
    });
    if(res.ok) { alert("Created! Please Login."); toggleAuth('login'); }
});

// LOGIN
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            email: document.getElementById('lEmail').value,
            password: document.getElementById('lPass').value
        })
    });
    const data = await res.json();
    if(res.ok) {
        document.getElementById('popSound').play();
        showScreen('dashboard');
        // Setting welcome text
        document.querySelector('.dash-hero h1').innerHTML = `Welcome, <span class="gradient-text">${data.name}</span>`;
    } else { alert("Error checking MongoDB credentials."); }
});

// QUIZ
function startQuiz() {
    document.getElementById('quiz-container').classList.remove('hidden');
    const q = questions[0];
    document.getElementById('question-text').textContent = q.q;
    const btnArea = document.getElementById('answer-buttons');
    btnArea.innerHTML = '';
    q.a.forEach(ans => {
        const btn = document.createElement('button');
        btn.className = 'secondary-btn dark-btn';
        btn.textContent = ans.t;
        btn.onclick = () => finishQuiz(ans.v);
        btnArea.appendChild(btn);
    });
    document.getElementById('quiz-container').scrollIntoView({ behavior: 'smooth' });
}

function finishQuiz(type) {
    document.getElementById('quiz-container').classList.add('hidden');
    document.getElementById('results-display').classList.remove('hidden');
    const data = skinRecs[type];
    document.getElementById('analysis-text').innerHTML = `<h3>Profile: ${data.title}</h3>`;
    document.getElementById('recommendations-list').innerHTML = data.products
        .map(p => `<div style="background:#222; padding:15px; margin:10px 0; border-radius:10px; border-left:4px solid #ff6b9d">✨ ${p}</div>`).join('');
}