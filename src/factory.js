// função para criar uma nova pessoa com os dados fornecidos
function criarPessoa(nome, nascimento, telefone, email) {
    const novaPessoa = {
        id: Date.now(), // vai gera um ID único com base no timestamp atual
        nome: nome,
        nascimento: nascimento,
        telefone: telefone,
        email: email
    };

    console.log('✅ Objeto pessoa criado:', novaPessoa);

    return novaPessoa;
}
