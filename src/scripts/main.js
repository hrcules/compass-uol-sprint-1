/**
 * @namespace App
 * @description Módulo principal da aplicação para gerenciamento de pessoas.
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log("Debug: DOM completamente carregado. Iniciando a aplicação.");

    const personForm = document.getElementById('person-form');
    const nameInput = document.getElementById('name');
    const birthdateInput = document.getElementById('birthdate');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const personList = document.getElementById('person-list');
    const formMessage = document.getElementById('form-message');

    let editingPersonId = null; // Para controlar se estamos editando ou criando

    /**
     * @function displayMessage
     * @description Exibe uma mensagem de status para o usuário.
     * @param {string} message - A mensagem a ser exibida.
     * @param {string} type - O tipo da mensagem (e.g., 'success', 'error').
     */
    function displayMessage(message, type) {
        showToast(message, type);
    }

    /**
     * @function validateForm
     * @description Valida os campos do formulário.
     * @param {string} name - Nome da pessoa.
     * @param {string} birthdate - Data de nascimento (formato YYYY-MM-DD).
     * @param {string} phone - Telefone da pessoa.
     * @param {string} email - Email da pessoa.
     * @returns {Object} Objeto com status de validação e mensagem de erro, se houver.
     */
    function validateForm(name, birthdate, phone, email) {
        // Validação de campos vazios
        if (!name || !birthdate || !phone || !email) {
            return { isValid: false, message: 'Por favor, preencha todos os campos.' };
        }

        // Validação de email
        const emailRegex = /^[^@]+@[^@]+\.[^@]+$/;
        if (!emailRegex.test(email)) {
            return { isValid: false, message: 'Por favor, insira um email válido (ex.: usuario@dominio.com).' };
        }

        // Validação de data de nascimento
        const birthDate = new Date(birthdate);
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Zera a hora para comparar apenas a data
        if (isNaN(birthDate.getTime())) {
            return { isValid: false, message: 'Por favor, insira uma data de nascimento válida.' };
        }
        if (birthDate > today) {
            return { isValid: false, message: 'A data de nascimento não pode ser futura.' };
        }

        return { isValid: true, message: '' };
    }

    /**
     * @function renderPeople
     * @description Renderiza a lista de pessoas na tabela HTML.
     */
    function renderPeople() {
        console.log("Debug: Renderizando a lista de pessoas.");
        personList.innerHTML = ''; // Limpa a lista existente
        const people = StorageService.getAllPeople();

        if (people.length === 0) {
            const noDataRow = document.createElement('tr');
            noDataRow.innerHTML = `<td colspan="5" style="text-align: center; padding: 1rem;">Nenhuma pessoa cadastrada ainda.</td>`;
            personList.appendChild(noDataRow);
            return;
        }

        people.forEach(personData => {
            const row = document.createElement('tr');
            row.setAttribute('data-id', personData.id); // Armazena o ID no atributo de dados

            row.innerHTML = `
                <td>${personData.name}</td>
                <td>${personData.birthdate}</td>
                <td>${personData.phone}</td>
                <td>${personData.email}</td>
                <td class="actions">
                    <button class="edit-btn" data-id="${personData.id}">Editar</button>
                    <button class="delete-btn" data-id="${personData.id}">Excluir</button>
                </td>
            `;
            personList.appendChild(row);
        });
        addEventListenersToButtons();
    }

    /**
     * @function addEventListenersToButtons
     * @description Adiciona listeners de evento aos botões de editar e excluir.
     */
    function addEventListenersToButtons() {
        console.log("Debug: Adicionando event listeners aos botões.");
        document.querySelectorAll('.edit-btn').forEach(button => {
            button.onclick = (event) => editPerson(event.target.dataset.id);
        });

        document.querySelectorAll('.delete-btn').forEach(button => {
            button.onclick = (event) => deletePerson(event.target.dataset.id);
        });
    }

    /**
     * @function clearForm
     * @description Limpa os campos do formulário e redefine o estado de edição.
     */
    function clearForm() {
        console.log("Debug: Limpando o formulário.");
        nameInput.value = '';
        birthdateInput.value = '';
        phoneInput.value = '';
        emailInput.value = '';
        personForm.querySelector('button[type="submit"]').textContent = 'Cadastrar';
        editingPersonId = null;
    }

    /**
     * @function editPerson
     * @description Preenche o formulário com os dados da pessoa para edição.
     * @param {string} id - O ID da pessoa a ser editada.
     */
    function editPerson(id) {
        console.log(`Debug: Iniciando edição para pessoa com ID: ${id}.`);
        const personToEdit = StorageService.getPersonById(id);
        if (personToEdit) {
            nameInput.value = personToEdit.name;
            birthdateInput.value = personToEdit.birthdate;
            phoneInput.value = personToEdit.phone;
            emailInput.value = personToEdit.email;
            personForm.querySelector('button[type="submit"]').textContent = 'Atualizar';
            editingPersonId = id; // Define o ID da pessoa que está sendo editada
            displayMessage('Modo de edição: Edite os campos e clique em Atualizar.', 'info');
        } else {
            console.error(`Erro: Pessoa com ID ${id} não encontrada para edição.`);
            displayMessage('Erro: Pessoa não encontrada para edição.', 'error');
        }
    }

    /**
     * @function deletePerson
     * @description Deleta uma pessoa do armazenamento e da UI.
     * @param {string} id - O ID da pessoa a ser deletada.
     */
    function deletePerson(id) {
        console.log(`Debug: Solicitando deleção para pessoa com ID: ${id}.`);

        // Toast de confirmação customizado
        showConfirmToast(
            'Tem certeza que deseja excluir esta pessoa?',
            () => {
                if (StorageService.deletePerson(id)) {
                    displayMessage('Pessoa excluída com sucesso!', 'success');
                    if (document.getElementById('person-list')) {
                        renderPeople();
                    }
                } else {
                    displayMessage('Erro ao excluir pessoa.', 'error');
                }
            }
        );
    }

    // Só adiciona eventos do formulário se ele existir (ou seja, só na página de cadastro)
    if (personForm && nameInput && birthdateInput && phoneInput && emailInput) {
        // Event Listener para o formulário de cadastro/edição
        personForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Evita o recarregamento da página
            console.log("Debug: Formulário enviado.");

            const name = nameInput.value.trim();
            const birthdate = birthdateInput.value.trim();
            const phone = phoneInput.value.trim();
            const email = emailInput.value.trim();

            // Valida os campos
            const validation = validateForm(name, birthdate, phone, email);
            if (!validation.isValid) {
                displayMessage(validation.message, 'error');
                console.warn(`Debug: Validação falhou: ${validation.message}`);
                return;
            }

            try {
                if (editingPersonId) {
                    // Modo de Edição
                    console.log(`Debug: Atualizando pessoa com ID: ${editingPersonId}.`);
                    const existingPersonData = StorageService.getPersonById(editingPersonId);

                    // Recria a instância de Person para usar o método update
                    const personInstance = PersonFactory.createPerson(
                        existingPersonData.name,
                        existingPersonData.birthdate,
                        existingPersonData.phone,
                        existingPersonData.email,
                        existingPersonData.id
                    );
                    personInstance.update({ name, birthdate, phone, email });

                    if (StorageService.updatePerson(personInstance)) {
                        displayMessage('Pessoa atualizada com sucesso!', 'success');
                    } else {
                        displayMessage('Erro ao atualizar pessoa.', 'error');
                    }
                } else {
                    // Modo de Criação
                    console.log("Debug: Criando nova pessoa.");
                    const newPerson = PersonFactory.createPerson(name, birthdate, phone, email);
                    StorageService.addPerson(newPerson);
                    displayMessage('Pessoa cadastrada com sucesso!', 'success');
                }

                clearForm();
                if (document.getElementById('person-list')) {
                    renderPeople(); // Atualiza a lista exibida
                }
            } catch (error) {
                console.error("Erro durante a operação de cadastro/atualização:", error);
                displayMessage(`Erro: ${error.message}`, 'error');
            }
        });

        // Máscara para o campo de telefone: (XX) X.XXXX-XXXX
        phoneInput.addEventListener('input', function (e) {
            let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não for dígito

            if (value.length > 11) value = value.slice(0, 11);

            if (value.length > 0) {
                value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
            }
            if (value.length > 6) {
                value = value.replace(/(\d{1})?(\d{4})(\d{4})$/, '$1.$2-$3');
            } else if (value.length > 2) {
                value = value.replace(/(\d{1})?(\d{0,4})$/, '$1.$2');
            }

            e.target.value = value;
        });
    }

    // Renderiza a lista de pessoas ao carregar a página de consulta
    if (typeof renderPeople === "function" && personList) {
        renderPeople();
    }
});

// Toast utilitário global
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => container.removeChild(toast), 400);
    }, 3000);
}

// Toast de confirmação
function showConfirmToast(message, onConfirm) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast info';
    toast.innerHTML = `
        <span>${message}</span>
        <button class="toast-btn-confirm">Sim</button>
        <button class="toast-btn-cancel">Não</button>
    `;

    // Estilo básico para botões
    toast.querySelectorAll('button').forEach(btn => {
        btn.style.marginLeft = '8px';
        btn.style.background = 'rgba(255,255,255,0.2)';
        btn.style.border = 'none';
        btn.style.color = '#fff';
        btn.style.padding = '4px 12px';
        btn.style.borderRadius = '4px';
        btn.style.cursor = 'pointer';
    });

    // Ações dos botões
    toast.querySelector('.toast-btn-confirm').onclick = () => {
        container.removeChild(toast);
        onConfirm();
    };
    toast.querySelector('.toast-btn-cancel').onclick = () => {
        container.removeChild(toast);
        displayMessage('Ação de exclusão cancelada.', 'info');
    };

    container.appendChild(toast);
}