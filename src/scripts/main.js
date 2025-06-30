/**
 * @namespace App
 * @description Módulo principal da aplicação para gerenciamento de pessoas.
 */
document.addEventListener('DOMContentLoaded', () => {
    // Seletores de elementos do DOM
    const personForm = document.getElementById('person-form');
    const nameInput = document.getElementById('name');
    const birthdateInput = document.getElementById('birthdate');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const personList = document.getElementById('person-list');

    console.log('[App] DOM completamente carregado.');

    // Exibe mensagens para o usuário
    function displayMessage(message, type) {
        showToast(message, type);
        console.log(`[App] Mensagem exibida: ${message} (${type})`);
    }

    // Validação dos campos do formulário
    function validateForm(name, birthdate, phone, email) {
        if (!name || !birthdate || !phone || !email) {
            return { isValid: false, message: 'Por favor, preencha todos os campos.' };
        }
        const emailRegex = /^[^@]+@[^@]+\.[^@]+$/;
        if (!emailRegex.test(email)) {
            return { isValid: false, message: 'Por favor, insira um email válido (ex.: usuario@dominio.com).' };
        }
        const birthDate = new Date(birthdate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (isNaN(birthDate.getTime())) {
            return { isValid: false, message: 'Por favor, insira uma data de nascimento válida.' };
        }
        if (birthDate > today) {
            return { isValid: false, message: 'A data de nascimento não pode ser futura.' };
        }
        return { isValid: true, message: '' };
    }

    // Renderiza a lista de pessoas na tabela
    function renderPeople() {
        if (!personList) return;
        personList.innerHTML = '';
        const people = StorageService.getAllPeople();
        console.log(`[App] Renderizando ${people.length} pessoas.`);
        if (people.length === 0) {
            personList.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 1rem;">Nenhuma pessoa cadastrada ainda.</td></tr>`;
            return;
        }
        people.forEach(personData => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${personData.name}</td>
                <td>${personData.birthdate}</td>
                <td>${personData.phone}</td>
                <td>${personData.email}</td>
                <td class="actions">
                    <button class="delete-btn" data-id="${personData.id}">Excluir</button>
                </td>
            `;
            personList.appendChild(row);
        });
        addDeleteListeners();
    }

    // Adiciona listeners aos botões de exclusão
    function addDeleteListeners() {
        document.querySelectorAll('.delete-btn').forEach(button => {
            button.onclick = (event) => deletePerson(event.target.dataset.id);
        });
        console.log('[App] Listeners de exclusão adicionados.');
    }

    // Limpa o formulário após cadastro
    function clearForm() {
        if (!nameInput || !birthdateInput || !phoneInput || !emailInput) return;
        nameInput.value = '';
        birthdateInput.value = '';
        phoneInput.value = '';
        emailInput.value = '';
        console.log('[App] Formulário limpo.');
    }

    // Exclui uma pessoa pelo ID
    function deletePerson(id) {
        showConfirmToast(
            'Tem certeza que deseja excluir esta pessoa?',
            () => {
                if (StorageService.deletePerson(id)) {
                    displayMessage('Pessoa excluída com sucesso!', 'success');
                    renderPeople();
                    console.log(`[App] Pessoa com id ${id} excluída.`);
                } else {
                    displayMessage('Erro ao excluir pessoa.', 'error');
                    console.log(`[App] Erro ao excluir pessoa com id ${id}.`);
                }
            }
        );
    }

    // Máscara para o campo de telefone
    function maskPhoneInput(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 11) value = value.slice(0, 11);
        if (value.length > 0) value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
        if (value.length > 6) value = value.replace(/(\d{1})?(\d{4})(\d{4})$/, '$1.$2-$3');
        else if (value.length > 2) value = value.replace(/(\d{1})?(\d{0,4})$/, '$1.$2');
        e.target.value = value;
    }

    // Eventos apenas na página de cadastro
    if (personForm && nameInput && birthdateInput && phoneInput && emailInput) {
        personForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const name = nameInput.value.trim();
            const birthdate = birthdateInput.value.trim();
            const phone = phoneInput.value.trim();
            const email = emailInput.value.trim();
            const validation = validateForm(name, birthdate, phone, email);
            if (!validation.isValid) {
                displayMessage(validation.message, 'error');
                return;
            }
            try {
                const newPerson = PersonFactory.createPerson(name, birthdate, phone, email);
                StorageService.addPerson(newPerson);
                displayMessage('Pessoa cadastrada com sucesso!', 'success');
                clearForm();
                console.log('[App] Pessoa cadastrada:', newPerson);
            } catch (error) {
                displayMessage(`Erro: ${error.message}`, 'error');
                console.error('[App] Erro ao cadastrar pessoa:', error);
            }
        });
        phoneInput.addEventListener('input', maskPhoneInput);
    }

    // Renderiza a lista na página de consulta
    if (personList) {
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
    console.log(`[Toast] ${type}: ${message}`);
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
    toast.querySelectorAll('button').forEach(btn => {
        btn.style.marginLeft = '8px';
        btn.style.background = 'rgba(255,255,255,0.2)';
        btn.style.border = 'none';
        btn.style.color = '#fff';
        btn.style.padding = '4px 12px';
        btn.style.borderRadius = '4px';
        btn.style.cursor = 'pointer';
    });
    toast.querySelector('.toast-btn-confirm').onclick = () => {
        container.removeChild(toast);
        onConfirm();
        console.log('[Toast] Confirmação: Sim');
    };
    toast.querySelector('.toast-btn-cancel').onclick = () => {
        container.removeChild(toast);
        showToast('Ação de exclusão cancelada.', 'info');
        console.log('[Toast] Confirmação: Não');
    };
    container.appendChild(toast);
}