const formulario = document.querySelector('#formulario-cadastro');
const campoNome = document.querySelector('#nome');
const campoNascimento = document.querySelector('#nascimento');
const campoTelefone = document.querySelector('#telefone');
const campoEmail = document.querySelector('#email');
const campoBusca = document.querySelector('#campo-busca');
const botaoBuscar = document.querySelector('#botao-buscar');
const divResultado = document.querySelector('#resultado');
const botaoRemover = document.querySelector('#botao-remover');

// adiciona evento para o envio do formulário de CADASTRO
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

// evento para BUSCAR uma pessoa
botaoBuscar.addEventListener('click', function () {
    const nomeBuscado = campoBusca.value.trim(); // remove espaços desnecessários

    console.log('✅ Nome buscado:', nomeBuscado);

    if (nomeBuscado === '') {
        alert('Digite um nome para buscar.');
        return;
    }

    // pega os cadastros lá no localStorage
    const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];

    // filtra os cadastros pelo nome e ignora letras maiúsculas/minúsculas para facilitar a busca
    const resultados = cadastros.filter(function (pessoa) {
        return pessoa.nome.toLowerCase().includes(nomeBuscado.toLowerCase());
    });

    console.log('✅ Resultados encontrads:', resultados);

    // limpa o resultado anterior
    divResultado.innerHTML = '';

    // mostra os resultados encontrados
    if (resultados.length > 0) {
        resultados.forEach(function (pessoa) {
        const bloco = document.createElement('div');
        bloco.innerHTML = `
            <p><strong>ID:</strong> ${pessoa.id}</p>
            <p><strong>Nome:</strong> ${pessoa.nome}</p>
            <p><strong>Nascimento:</strong> ${pessoa.nascimento}</p>
            <p><strong>Telefone:</strong> ${pessoa.telefone}</p>
            <p><strong>Email:</strong> ${pessoa.email}</p>
            <hr>
        `;
        divResultado.appendChild(bloco);
        });
    } else {
        divResultado.innerHTML = '<p>Nenhuma pessoa encontrada com esse nome.</p>';
    }

    // limpa o campo de busca após buscar
    campoBusca.value = '';
});

// evento para REMOVER pessoa
botaoRemover.addEventListener('click', function () {
    const nomeRemover = campoBusca.value.trim();

    console.log('✅ Nome removido:', nomeRemover);

    // alerta para caso o usuário não digite nada
    if (nomeRemover === '') {
        alert('Digite um nome para remover!');
        return;
    }

    // pega os cadastros
    const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];

    // filtra os cadastros e remove quem tem o nome igual
    const cadastrosAtualizados = cadastros.filter(function (pessoa) {
        return pessoa.nome.toLowerCase() !== nomeRemover.toLowerCase();
    });

    console.log(`✅ Total antes: ${cadastros.length}, agora: ${cadastrosAtualizados.length}`);

    // verifica se realmente houve a remoção
    if (cadastros.length === cadastrosAtualizados.length) {
        alert('Nenhum cadastro encontrado com esse nome.');
    } else {
        // atualiza o localStorage com a lista nova
        localStorage.setItem('cadastros', JSON.stringify(cadastrosAtualizados));
        alert('Cadastro(s) removido(s) com sucesso!');
    }

    // limpa o campo de busca e resultados
    campoBusca.value = '';
    divResultado.innerHTML = '';
});
