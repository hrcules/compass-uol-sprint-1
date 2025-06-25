function criarPessoa(nome, dataNascimento, telefone, email) {
    return {
        id: Date.now(),
        nome,
        dataNascimento,
        telefone,
        email,
    };
}
