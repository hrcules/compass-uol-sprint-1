// Factory para criar o objeto Pessoa
function Pessoa(nome, dataNascimento, telefone, email) {
    console.log('Criando uma nova pessoa:', { nome, dataNascimento, telefone, email });
    return {
        nome,
        dataNascimento,
        telefone,
        email,
    };
}

let indiceEditando = null; // Variável para armazenar o índice do cadastro que está sendo editado

// Função para salvar o cadastro no LocalStorage
function salvarCadastro(pessoa) {
    let cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
    console.log("Antes de salvar:", cadastros); // Verifica se já existe um cadastro com o mesmo email

    cadastros.push(pessoa);
    localStorage.setItem('cadastros', JSON.stringify(cadastros));

    console.log("Cadastro salvo:", pessoa);
}

// Função listar os cadastros salvos
function listarCadastros() {
    const lista = document.getElementById('listaCadastros');
    lista.innerHTML = '';

    const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
    console.log("Listando cadastros:", cadastros); // Exibe os cadastros no console

    cadastros.forEach((pessoa, index) => {
        const dataFormatada = formatarDataParaBR(pessoa.dataNascimento);

        const item = document.createElement('li');
        item.classList.add('item-cadastro');

        item.innerHTML = `
            <p><strong>Nome:</strong> ${pessoa.nome}</p>
            <p><strong>Data de Nascimento:</strong> ${dataFormatada}</p>
            <p><strong>Telefone:</strong> ${pessoa.telefone}</p>
            <p><strong>Email:</strong> ${pessoa.email}</p>
        `;

        const botaoExcluir = document.createElement('button');
        botaoExcluir.textContent = 'Excluir';
        botaoExcluir.classList.add('btn-excluir');
        botaoExcluir.onclick = () => {
            console.log(`Excluindo cadastro do índice: ${index}`);
            deletarCadastro(index);
        };

        const botaoEditar = document.createElement('button');
        botaoEditar.textContent = 'Editar';
        botaoEditar.classList.add('btn-editar');
        botaoEditar.onclick = () => {
            console.log(`Editando cadastro do índice: ${index}`);
            carregarCadastroParaEdicao(index);
        }

        item.appendChild(botaoExcluir);
        item.appendChild(botaoEditar);
        lista.appendChild(item);
    });
}

// Função para deletar um cadastro
function deletarCadastro(index) {
    let cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];

    console.log(`Tentando excluir cadastro no índice: ${index}`);
    console.log("Cadastros atuais:", cadastros); // Exibe os cadastros antes da exclusão

    if (index >= 0 && index < cadastros.length) {
        const removido = cadastros.splice(index, 1); // Remove o cadastro pelo índice
        localStorage.setItem('cadastros', JSON.stringify(cadastros));

        console.log("Cadastro removido:", removido);
        listarCadastros(); // Atualiza a lista
        mostrarMensagem('✅ Cadastro excluído com sucesso!', 'sucesso');
    } else {
        console.warn("Índice inválido para exclusão:", index);
        mostrarMensagem('⚠️ Cadastro não encontrado.', 'erro');
    }
}

// Função para carrgar dados para edição
function carregarCadastroParaEdicao(index) {
    const cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];
    const pessoa = cadastros[index];

    if (!pessoa) {
        console.warn("Pessoa não encontrada para edição:", index);
        return;
    }

    console.log("Carregando cadastro para edição:", pessoa);

    document.getElementById('nome').value = pessoa.nome;
    document.getElementById('dataNascimento').value = pessoa.dataNascimento;
    document.getElementById('telefone').value = pessoa.telefone;
    document.getElementById('email').value = pessoa.email;

    indiceEditando = index; // Armazena o índice do cadastro que está sendo editado
    document.querySelector('button[type="submit"]').textContent = 'Atualizar Cadastro'; // Altera o texto do botão de envio
}

// Função para formatar a data para o formato DD/MM/YYYY
function formatarDataParaBR(dataISO) {
    if (!dataISO) return '';
    const partes = dataISO.split('-');
    if (partes.length === 3) {
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }
    return dataISO; // Retorna a data original se não estiver no formato esperado
}

// Função para mostrar mensagens de sucesso ou erro
function mostrarMensagem(texto, tipo) {
    const mensagemDiv = document.getElementById('mensagem');
    mensagemDiv.textContent = texto;

    if (tipo === 'sucesso') {
        mensagemDiv.style.backgroundColor = '#d4edda'; // Verde claro
        mensagemDiv.style.color = '#155724'; // Texto verde escuro
        mensagemDiv.style.display = '1px solid #c3e6cb'; // Borda verde claro
    } else if (tipo === 'erro') {
        mensagemDiv.style.backgroundColor = '#f8d7da'; // Vermelho claro
        mensagemDiv.style.color = '#721c24'; // Texto vermelho escuro
        mensagemDiv.style.border = '1px solid #f5c6cb'; // Borda vermelha claro
    }

    mensagemDiv.style.display = 'block'; // Exibe a mensagem

    //Oculta a mensagem após 3 segundos
    setTimeout(() => {
        mensagemDiv.style.display = 'none'; // Oculta a mensagem após 3 segundos
    }, 3000);
}

// Função de validação e envio do formulário
document.getElementById('cadastroForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o envio do formulário

    const nome = document.getElementById('nome').value.trim();
    const dataNascimento = document.getElementById('dataNascimento').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const email = document.getElementById('email').value.trim();

    console.log("Dados recebidos: ", { nome, dataNascimento, telefone, email });

    // Verificação de campos vazios
    if (!nome || !dataNascimento || !telefone || !email) {
        console.warn("Campos obrigatórios vazios");
        mostrarMensagem('⚠️ Todos os campos são obrigatórios.', 'erro');
        return;
    }

    // Validação da data de nascimento (não pode ser futura)
    const dataSelecionada = new Date(dataNascimento);
    const hoje = new Date();
    console.log("Validando data:", { dataSelecionada, hoje });
    if (isNaN(dataSelecionada.getTime()) || dataSelecionada > hoje) {
        console.warn("Data inválida:", dataSelecionada);
        mostrarMensagem('⚠️ Data de nascimento inválida. Não pode ser futura.', 'erro');
        return;
    }

    // Validação do telefone (não pode estar vazio)
    if (telefone.replace(/\D/g, '').length !== 11) {
        console.warn("Telefone inválido:", telefone);
        mostrarMensagem('⚠️ Telefone inválido. Deve conter pelo menos 10 dígitos.', 'erro');
        return;
    }

    // Validação simples de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        console.warn("Email inválido:", email);
        mostrarMensagem('⚠️ Email inválido. Por favor, insira um email válido.', 'erro');
        return;
    }

    // Criar e salvar a nova pessoa
    const novaPessoa = Pessoa(nome, dataNascimento, telefone, email);
    let cadastros = JSON.parse(localStorage.getItem('cadastros')) || [];

    if (indiceEditando !== null) {
        cadastros[indiceEditando] = novaPessoa; // Atualiza o cadastro existente
        localStorage.setItem('cadastros', JSON.stringify(cadastros));
        mostrarMensagem('✅ Cadastro atualizado com sucesso!', 'sucesso');
        indiceEditando = null; // Reseta o índice de edição
        document.querySelector('button[type="submit"]').textContent = 'Salvar Cadastro'; // Reseta o texto do botão
    } else {
        salvarCadastro(novaPessoa); // Salva o novo cadastro
        mostrarMensagem('✅ Cadastro salvo com sucesso!', 'sucesso');
    }

    listarCadastros(); // Atualiza a lista de cadastros
    this.reset(); // Limpa o formulário
});

// Máscara para o campo de telefone
const inputTelefone = document.getElementById('telefone');
inputTelefone.addEventListener('input', function (e) {
    let numero = this.value.replace(/\D/g, ''); // Remove tudo que não for número

    // Limita a 11 dígitos
    if (numero.length > 11) numero = numero.slice(0, 11);

    // Aplica a máscara manualmente
    let formatado = '';

    if (numero.length > 0) {
        formatado += '(' + numero.slice(0, 2);
    }
    if (numero.length >= 3) {
        formatado += ')' + numero.slice(2, 7);
    }
    if (numero.length >= 8) {
        formatado += '-' + numero.slice(7);
    }

    this.value = formatado;
});

// Executar listagem ao carregar a página
console.log("Página carregada: listando cadastros");
listarCadastros();