// Menu mobile
document.querySelector('.menu-toggle')?.addEventListener('click', () => {
    document.querySelector('.nav-links')?.classList.toggle('show');
});

// Botão explorar na home
document.getElementById('exploreBtn')?.addEventListener('click', () => {
    alert('Explore nossos projetos e produtos incríveis! 🚀');
});

// ---------- PROJETOS ----------
const projetosData = [
    { nome: "Ecoleta Web", tipo: "web", desc: "Plataforma de coleta seletiva", img: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=300&h=200&fit=crop" },
    { nome: "App Saúde Mobile", tipo: "mobile", desc: "Monitoramento de bem-estar", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&h=200&fit=crop" },
    { nome: "Chatbot IA", tipo: "ia", desc: "Assistente virtual inteligente", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=200&fit=crop" },
    { nome: "Dashboard Web3", tipo: "web", desc: "Análise de dados descentralizados", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop" },
    { nome: "Fitness Tracker", tipo: "mobile", desc: "App para exercícios físicos", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300&h=200&fit=crop" }
];

function renderProjetos(filtro = "all") {
    const container = document.getElementById('projectsContainer');
    if (!container) return;
    const filtrados = filtro === "all" ? projetosData : projetosData.filter(p => p.tipo === filtro);
    container.innerHTML = filtrados.map(proj => `
        <div class="project-card">
            <img src="${proj.img}" style="width:100%; height:150px; object-fit:cover; border-radius:12px;">
            <h3>${proj.nome}</h3>
            <p>${proj.desc}</p>
            <button class="btn-small dynamic-hover" onclick="alert('Detalhes do projeto ${proj.nome}')">Ver detalhes</button>
        </div>
    `).join('');
}

// Filtros projetos
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjetos(btn.dataset.filter);
    });
});

// ---------- PRODUTOS ----------
const produtosData = [
    { nome: "NeuroCore", preco: "R$ 499", desc: "Processador neural para edge computing", img: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=300&h=200&fit=crop" },
    { nome: "Vision Kit", preco: "R$ 299", desc: "Câmera com IA integrada", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=200&fit=crop" },
    { nome: "CloudMesh", preco: "R$ 899", desc: "Roteador mesh inteligente", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&h=200&fit=crop" }
];

function renderProdutos() {
    const container = document.getElementById('productsContainer');
    if (!container) return;
    container.innerHTML = produtosData.map(prod => `
        <div class="product-card">
            <img src="${prod.img}" style="width:100%; height:180px; object-fit:cover; border-radius:16px;">
            <h3>${prod.nome}</h3>
            <p>${prod.desc}</p>
            <strong>${prod.preco}</strong><br>
            <button class="btn-dynamic" style="margin-top:10px;" onclick="alert('Produto ${prod.nome} adicionado!')">Comprar agora</button>
        </div>
    `).join('');
}

// ---------- CONTATO com ADMIN ----------
const form = document.getElementById('adminContactForm');
const adminMessagesDiv = document.getElementById('adminMessages');

function addAdminMessage(nome, email, assunto, mensagem) {
    if (!adminMessagesDiv) return;
    const msgDiv = document.createElement('div');
    msgDiv.className = 'admin-message-item';
    msgDiv.innerHTML = `<strong>${nome}</strong> (${email}) - <em>${assunto}</em><br>${mensagem}<hr>`;
    adminMessagesDiv.prepend(msgDiv);
}

form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const assunto = document.getElementById('assunto').value;
    const mensagem = document.getElementById('mensagem').value;
    
    // Validação simples
    if(!nome || !email || !assunto || !mensagem) {
        document.getElementById('formFeedback').innerHTML = "<span style='color:red'>Preencha todos os campos!</span>";
        return;
    }
    
    // Envia para admin
    addAdminMessage(nome, email, assunto, mensagem);
    document.getElementById('formFeedback').innerHTML = "<span style='color:lightgreen'>✅ Mensagem enviada para administração!</span>";
    form.reset();
    
    // Limpa feedback após 3 segundos
    setTimeout(() => {
        const fb = document.getElementById('formFeedback');
        if(fb) fb.innerHTML = "";
    }, 3000);
});

// Inicializar renderizações dinâmicas
if(document.getElementById('projectsContainer')) renderProjetos('all');
if(document.getElementById('productsContainer')) renderProdutos();
