// Factory para criar o objeto Pessoa
function Pessoa(nome, dataNascimento, telefone, email) {
    return {
        nome,
        dataNascimento,
        telefone,
        email,
    };
}

// Função para salvar o cadastro no LocalStorage
function salvarCadastro(pessoa) {
    let cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
    cadastros.push(pessoa);
    localStorage.setItem('cadastros', JSON.stringify(cadastros));
}