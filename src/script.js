const formulario = document.querySelector('#formulario-cadastro');
const campoNome = document.querySelector('#nome');
const campoNascimento = document.querySelector('#nascimento');
const campoTelefone = document.querySelector('#telefone');
const campoEmail = document.querySelector('#email');

// adiciona evento para o envio do formulário
formulario.addEventListener('submit', function (evento) {
    evento.preventDefault(); // evita que a página recarregue

    const nome = campoNome.value; //pega o valor que foi digitado
    const nascimento = campoNascimento.value;
    const telefone = campoTelefone.value;
    const email = campoEmail.value;

    console.log('✅ dados digitados:', { nome, nascimento, telefone, email });

    if (!nome || !nascimento || !telefone || !email) {
        alert('Por favor, preencha todos os campos!');
        return;
    }

    // cria um novo objeto pessoa com a Factory
    const novaPessoa = criarPessoa(nome, nascimento, telefone, email);
    console.log('✅ nova pessoa criada:', novaPessoa);

    // recupera os cadastros já salvos ou inicia um array vazio se não houver
    const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
    cadastros.push(novaPessoa); // Adiciona a nova pessoa no array
    localStorage.setItem('cadastros', JSON.stringify(cadastros)); // Salva o array atualizado no localStorage

    console.log('✅ localStorage atualizado:', cadastros);

    // limpa os campos do formulário
    formulario.reset();
    alert('Seu cadastro foi realizado com sucesso!!')
});
