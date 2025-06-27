function criarPessoa(nome, dataNascimento, telefone, email) {
    if (!nome || !dataNascimento || !telefone || !email) {
        throw new Error("Dados inválidos para criação de pessoa.");
    }
    return {
        id: Date.now(),
        nome,
        dataNascimento,
        telefone,
        email,
    };
}