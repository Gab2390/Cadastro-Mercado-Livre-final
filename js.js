import { Cliente } from './classes.js';
import { gerarId, renderClientList, showMessage, contarClientes } from './utils.js';

let clientes = [];
let dom = {};

document.addEventListener('DOMContentLoaded', () => {
    // Captura o DOM apenas uma vez[cite: 12]
    dom = {
        formularioCadastro: document.getElementById('formularioCadastro'),
        inputNome: document.getElementById('nome'),
        inputEmail: document.getElementById('email'),
        mensagemDiv: document.getElementById('mensagem'),
        listaClientes: document.getElementById('listaClientes')
    };

    clientes = JSON.parse(localStorage.getItem('clientes')) || [];
    atualizarInterface();

    dom.formularioCadastro.addEventListener('submit', cadastrarCliente);
    dom.listaClientes.addEventListener('click', handleListaClick);
});

function cadastrarCliente(event) {
    event.preventDefault();
    const nome = dom.inputNome.value.trim();
    const email = dom.inputEmail.value.trim();

    // Validação de duplicidade usando logicamente o conceito de busca[cite: 12]
    if (clientes.some(c => c.email === email)) {
        showMessage(dom.mensagemDiv, '❌ E-mail já cadastrado.', 'erro');
        return;
    }

    const novo = new Cliente(gerarId(clientes), nome, email);
    clientes.push(novo);
    salvarDados();
    
    showMessage(dom.mensagemDiv, '✓ Cadastrado com sucesso!', 'sucesso');
    dom.formularioCadastro.reset();
    atualizarInterface();
}

function handleListaClick(event) {
    const id = parseInt(event.target.dataset.id);
    if (!id) return;

    if (confirm('Deseja excluir este cliente?')) {
        // TÉCNICA FILTER: Exclusão funcional[cite: 12]
        clientes = clientes.filter(c => c.id !== id);
        salvarDados();
        atualizarInterface();
    }
}

function atualizarInterface() {
    renderClientList(dom.listaClientes, clientes);[cite: 12]
    console.log("Total:", contarClientes(clientes));[cite: 12]
}

function salvarDados() {
    localStorage.setItem('clientes', JSON.stringify(clientes));[cite: 12]
}