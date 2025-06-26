// Factory: Cria um objeto pessoa.
function Pessoa(nome, nascimento, telefone, email) {
    return { nome, nascimento, telefone, email };
}

const database = {
    getPessoas: () => JSON.parse(localStorage.getItem("pessoas")) || [],
    setPessoas: (pessoas) => localStorage.setItem("pessoas", JSON.stringify(pessoas)),
};

const formCadastro = document.getElementById("cadastroForm");
const listaPessoasTbody = document.getElementById("listaPessoas");

// Máscara de telefone 
if (document.getElementById("telefone")) {
    document.getElementById("telefone").addEventListener("input", function (e) {
        let valor = e.target.value.replace(/\D/g, "");


        if (valor.length > 11) valor = valor.substring(0, 11);

        // Aplica máscara: (XX) XXXXX-XXXX
        if (valor.length > 0) {
            valor = valor.replace(/^(\d{0,2})(\d{0,5})(\d{0,4})/, "($1) $2-$3");
        }

        e.target.value = valor.trim();
    });
}

// Pega os dados do formulário, cria uma nova pessoa e a salva no localStorage.
function adicionarPessoa(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const nascimento = document.getElementById("nascimento").value;
    const telefone = document.getElementById("telefone").value.replace(/\D/g, "");
    const email = document.getElementById("email").value.toLowerCase();

    const pessoas = database.getPessoas();

    if (pessoas.some(p => p.email === email)) {
        alert("Erro: Este e-mail já foi cadastrado.");
        return;
    }

    const novaPessoa = Pessoa(nome, nascimento, telefone, email);
    pessoas.push(novaPessoa);
    database.setPessoas(pessoas);

    alert("Pessoa cadastrada com sucesso!");
    formCadastro.reset();
}

// Limpa e redesenha a tabela HTML com os dados do localStorage.
function renderizarTabela() {
    listaPessoasTbody.innerHTML = "";
    const pessoas = database.getPessoas();

    pessoas.forEach(pessoa => {
        const tr = document.createElement("tr");

        const telFormatado = pessoa.telefone.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");

        tr.innerHTML = `
            <td>${pessoa.nome}</td>
            <td>${new Date(pessoa.nascimento).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</td>
            <td>${telFormatado}</td>
            <td>${pessoa.email}</td>
            <td><button class="remover-btn" data-id="${pessoa.email}">Remover</button></td>
        `;
        listaPessoasTbody.appendChild(tr);
    });
}

// Deleta uma pessoa do localStorage ao clicar no botao Remover.
function removerPessoa(event) {
    if (event.target.classList.contains("remover-btn")) {
        const emailParaRemover = event.target.dataset.id;

        if (confirm(`Tem certeza que deseja remover este cadastro?`)) {
            let pessoas = database.getPessoas();
            pessoas = pessoas.filter(p => p.email !== emailParaRemover);
            database.setPessoas(pessoas);
            renderizarTabela();
        }
    }
}

//Inicialização da Aplicação 
if (formCadastro) {
    formCadastro.addEventListener("submit", adicionarPessoa);
}

if (listaPessoasTbody) {
    document.addEventListener('DOMContentLoaded', renderizarTabela);
    listaPessoasTbody.addEventListener("click", removerPessoa);
}