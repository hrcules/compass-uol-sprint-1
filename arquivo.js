// Factory para criar o objeto Pessoa
function Pessoa(nome, dataNascimento, telefone, email) {
    return {
        nome,
        dataNascimento,
        telefone,
        email,
    };
}

// Função para salvar o casdastro no LocalStorage
function salvarCadastro(pessoa) {
    let casdastro = JSON.parse(localStorage.getItem('cadastro')) || [];
    casdastro.push(pessoa);
    localStorage.setItem('cadastro', JSON.stringify(casdastro));
}