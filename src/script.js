const formulario = document.querySelector('#formulario-cadastro');
const campoNome = document.querySelector('#nome');
const campoNascimento = document.querySelector('#nascimento');
const campoTelefone = document.querySelector('#telefone');
const campoEmail = document.querySelector('#email');
const campoBusca = document.querySelector('#campo-busca');
const botaoBuscar = document.querySelector('#botao-buscar');
const divResultado = document.querySelector('#resultado');
const botaoRemover = document.querySelector('#botao-remover');

let idEditando = null; // Essa variável controla se o formulário está no modo "editar"

// adiciona evento para o envio do formulário de CADASTRO ou EDIÇÂO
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
    
    // atualizando uma cliente
    if (idEditando) {
        const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
        const index = cadastros.findIndex(p => p.id === idEditando);

        // caso encontrou a pessoa no array
        if (index !== -1) {
            // atualiza os dados
            cadastros[index].nome = nome;
            cadastros[index].nascimento = nascimento;
            cadastros[index].telefone = telefone;
            cadastros[index].email = email;

            // salva o array atualizado lá no localStorage
            localStorage.setItem('cadastros', JSON.stringify(cadastros));
            alert('Cadastro atualizado com sucesso!');

            console.log('✅ Cadastro editado e salvo no localStorage:', cadastros[index]);
        }

        // reseta o estado de edição
        idEditando = null;

        //reseta o botão de cadastro
        const botaoSubmit = formulario.querySelector('button[type="submit"]');
        botaoSubmit.textContent = 'Cadastrar';

        // limpa o formulário e os resultados da busca
        formulario.reset();
        divResultado.innerHTML = '';

        // finalizar a execução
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
                <button onclick='editarPessoa(${pessoa.id})'>Editar</button>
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

// evento para REMOVER pessoa por ID
botaoRemover.addEventListener('click', function () {

    // captura o valor que o usuário digitou no campo de busca
    const idRemover = campoBusca.value.trim(); // remove espaços em branco

    console.log('✅ ID a remover:', idRemover);

    if (idRemover === '') {
        alert('Digite o ID da pessoa para remover!');
        return;
    }

    // pega a lista de cadastros salvos no localStorage,caso não exista, inicia como um array vazio
    const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];

    // cria um novo array filtrado e excluindo a pessoa com o ID informado, caso o ID da pessoa seja diferente do digitado, ela continua no array
    const cadastrosAtualizados = cadastros.filter(function (pessoa) {
        return pessoa.id.toString() !== idRemover;
    });

    console.log(`✅ Total antes: ${cadastros.length}, depois: ${cadastrosAtualizados.length}`);

    // verifica se o array foi alterado, se nada foi removido, significa que não havia pessoa com o ID
    if (cadastros.length === cadastrosAtualizados.length) {
        alert('Nenhum cadastro encontrado com esse ID!');
    } else {
        // se alguém foi removido, atualiza o localStorage com o novo array
        localStorage.setItem('cadastros', JSON.stringify(cadastrosAtualizados));
        alert('Cadastro removido com sucesso!');
    }

    // Limpa o campo de busca e a area de resultado após a ação
    campoBusca.value = '';
    divResultado.innerHTML = '';
});

function editarPessoa(id) {

    console.log('✅ Edição com o ID:', id);

    const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
    const pessoa = cadastros.find(p => p.id === id);

    if (!pessoa) {
        alert('Pessoa não encontrada!');
        return;
    }

    // Preenche os campos com os dados da pessoa encontrada
    campoNome.value = pessoa.nome;
    campoNascimento.value = pessoa.nascimento;
    campoTelefone.value = pessoa.telefone;
    campoEmail.value = pessoa.email;

    // armazena o ID da pessoa sendo editada para uso
    idEditando = id;

    // Muda o botão para "Atualizar"
    const botaoSubmit = formulario.querySelector('button[type="submit"]');
    botaoSubmit.textContent = 'Atualizar';
}