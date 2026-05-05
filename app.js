iimport { Cliente } from './classes.js';
import { gerarId, renderClientList, showMessage, contarClientes } from './utils.js';

let clientes = JSON.parse(localStorage.getItem('clientes')) || [];
const form = document.getElementById('formularioCadastro');
const listaContainer = document.getElementById('listaClientes');
const msgDiv = document.getElementById('mensagem');

const atualizarUI = () => {
    renderClientList(listaContainer, clientes);[cite: 12]
    console.log("Total atualizado:", contarClientes(clientes));[cite: 12]
    localStorage.setItem('clientes', JSON.stringify(clientes));[cite: 12]
};

// Captura de evento sem usar 'onclick' no HTML
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();

    // TÉCNICA FIND/SOME: Validação de e-mail duplicado
    if (clientes.some(c => c.email === email)) {
        return showMessage(msgDiv, 'E-mail já cadastrado!', 'erro');
    }

    clientes.push(new Cliente(gerarId(clientes), nome, email));
    form.reset();
    atualizarUI();
    showMessage(msgDiv, 'Cadastrado com sucesso!', 'sucesso');
});

// TÉCNICA FILTER: Exclusão funcional via delegação de evento[cite: 9, 12]
listaContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-excluir')) {
        const id = parseInt(e.target.dataset.id);
        clientes = clientes.filter(c => c.id !== id);[cite: 12]
        atualizarUI();
    }
});

atualizarUI();