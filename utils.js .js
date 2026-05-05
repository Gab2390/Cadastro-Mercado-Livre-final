/// TÉCNICA MAP: Transforma o array de objetos em elementos HTML[cite: 14]
export function renderClientList(container, clientes) {
    container.innerHTML = clientes.map(cliente => `
        <div class="cliente-card">
            <h3>${cliente.nome}</h3>
            <p>${cliente.email}</p>
            <button class="btn-excluir" data-id="${cliente.id}">Excluir</button>
        </div>
    `).join('');
}

// Gera ID único baseado na lista atual[cite: 14]
export function gerarId(clientes) {
    return clientes.length ? Math.max(...clientes.map(c => c.id)) + 1 : 1;
}

// TÉCNICA REDUCE: Função pura para contar o total de clientes[cite: 12]
export function contarClientes(clientes) {
    return clientes.reduce((acc) => acc + 1, 0);
}

export function showMessage(container, texto, tipo) {
    container.textContent = texto;
    container.className = `mensagem ${tipo}`;
}