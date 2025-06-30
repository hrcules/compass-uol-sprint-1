// Variável global para controlar o índice de edição
let editIndex = null;

// Função utilitária para obter elementos e valores do formulário de usuário
function getUserFromForm() {
    return {
        name: document.getElementById("name").value.trim(),
        firstname: document.getElementById("segundoNome").value.trim(),
        date: document.getElementById("birthdate").value,
        email: document.getElementById("email").value.trim().toLowerCase(),
        number: document.getElementById("telephone").value.trim(),
        address: document.getElementById("address").value.trim(),
        genero: document.querySelector('input[name="gener"]:checked')?.value || null
    };
}

// Função utilitária para obter a lista de usuários do localStorage
function getUsuarios() {
    const usuarios = JSON.parse(localStorage.getItem("Usuario")) || [];
    return Array.isArray(usuarios) ? usuarios : [usuarios];
}

// Função utilitária para salvar a lista de usuários no localStorage
function setUsuarios(usuarios) {
    localStorage.setItem("Usuario", JSON.stringify(usuarios));
}

// Função para criar ou atualizar usuário
function criarOuAtualizarUsuario() {
    const usuario = getUserFromForm();
    let usuarios = getUsuarios();

    if (editIndex !== null) {
        usuarios[editIndex] = usuario;
        editIndex = null;
        alert("Usuário atualizado com sucesso!");
    } else {
        if (usuarios.some(u => u.email === usuario.email)) {
            alert("Já existe um usuário com este e-mail.");
            return;
        }
        usuarios.push(usuario);
        alert("Usuário adicionado com sucesso!");
    }

    setUsuarios(usuarios);
    renderUserList();
    document.getElementById("form").reset();
}

// Função para consultar usuário pelo e-mail
function consultarUsuario(event) {
    event.preventDefault();
    const email = document.getElementById('search_email').value.trim().toLowerCase();
    const resultDiv = document.getElementById('search_result');
    resultDiv.innerHTML = '';

    const usuarios = getUsuarios();
    const user = usuarios.find(u => u.email === email);

    resultDiv.innerHTML = user
        ? `<div class="user-card">
                <span><strong>Nome:</strong> ${user.name} ${user.firstname}</span>
                <span><strong>E-mail:</strong> ${user.email}</span>
                <span><strong>Data de Nascimento:</strong> ${user.date}</span>
                <span><strong>Telefone:</strong> ${user.number}</span>
                <span><strong>Endereço:</strong> ${user.address}</span>
                <span><strong>Gênero:</strong> ${user.genero}</span>
            </div>`
        : `<span class="not-found">Usuário não encontrado.</span>`;
}

// Função para renderizar a lista de usuários
function renderUserList() {
    const userList = document.getElementById('user_list');
    if (!userList) return;

    userList.innerHTML = "";
    const usuarios = getUsuarios();

    usuarios.forEach((user, index) => {
        const li = document.createElement('li');
        li.className = 'user-list-item';
        li.innerHTML = `
            <span>
                <strong>${user.name} ${user.firstname}</strong> |
                Email: ${user.email}
            </span>
            <button class="btn-edit" data-index="${index}">
                <i class="fa-solid fa-pen"></i> Editar
            </button>
            <button class="btn-delete" data-index="${index}">
                <i class="fa-solid fa-trash"></i> Deletar
            </button>
        `;
        userList.appendChild(li);
    });

    // Delegação de eventos para editar e deletar
    userList.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', () => redirectToEdit(Number(btn.dataset.index)));
    });
    userList.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', () => deleteUser(Number(btn.dataset.index)));
    });
}

// Função para redirecionar para a página de edição de usuário
function redirectToEdit(index) {
    localStorage.setItem("editIndex", index);
    window.location.href = "index.html";
}

// Função para deletar usuário
function deleteUser(index) {
    const usuarios = getUsuarios();

    if (confirm("Tem certeza que deseja deletar este usuário?")) {
        usuarios.splice(index, 1);
        setUsuarios(usuarios);
        renderUserList();
    }
}

// Função para preencher o formulário para edição de usuário
function editUser(index) {
    const usuarios = getUsuarios();
    const user = usuarios[index];

    document.getElementById("name").value = user.name;
    document.getElementById("segundoNome").value = user.firstname;
    document.getElementById("birthdate").value = user.date;
    document.getElementById("email").value = user.email;
    document.getElementById("telephone").value = user.number;
    document.getElementById("address").value = user.address;

    const generoRadio = document.querySelector(`input[name="gener"][value="${user.genero}"]`);
    if (generoRadio) generoRadio.checked = true;

    editIndex = index;
    alert("Você está editando um usuário. Após ajustar, clique em 'Adicionar Usuário' para salvar.");
}

// Evento principal ao carregar a página
document.addEventListener("DOMContentLoaded", function () {
    renderUserList();

    const form = document.getElementById("form");
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            criarOuAtualizarUsuario();
        });

        // Verifica se há um índice para edição vindo da lista de usuários
        const editIndexStorage = localStorage.getItem("editIndex");
        if (editIndexStorage !== null) {
            editUser(Number(editIndexStorage));
            localStorage.removeItem("editIndex");
        }
    }

    const consultaForm = document.getElementById("consulta_form");
    if (consultaForm) {
        consultaForm.addEventListener("submit", consultarUsuario);
    }
});