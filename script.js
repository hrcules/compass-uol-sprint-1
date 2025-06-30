document.addEventListener('DOMContentLoaded', () => {
  // Factory de Pessoa
  const PessoaFactory = (() => {
    const STORAGE_KEY = 'pessoas';
    
    const getPessoas = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    const criarPessoa = (dados) => {
      const pessoas = getPessoas();
      const pessoaExistente = dados.id ? pessoas.find(p => p.id === dados.id) : null;
      
      const novaPessoa = {
        id: dados.id || Date.now(),
        nome: dados.nome.trim(),
        email: dados.email.trim(),
        telefone: dados.telefone.trim(),
        dataNascimento: dados.dataNascimento
      };

      if (pessoaExistente) {
        // Atualização
        Object.assign(pessoaExistente, novaPessoa);
      } else {
        // Nova pessoa
        pessoas.push(novaPessoa);
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pessoas));
      return novaPessoa;
    };

    const buscarPessoa = (id) => getPessoas().find(p => p.id === id);
    
    const excluirPessoa = (id) => {
      const pessoas = getPessoas().filter(p => p.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pessoas));
    };
    
    const limparTudo = () => localStorage.removeItem(STORAGE_KEY);
    
    const contarPessoas = () => getPessoas().length;

    return {
      criarPessoa,
      buscarPessoa,
      excluirPessoa,
      limparTudo,
      contarPessoas,
      getPessoas
    };
  })();

  // Elementos DOM
  const form = document.getElementById('formPessoa');
  const feedback = document.getElementById('feedback');
  const listaPessoas = document.getElementById('listaPessoas');
  const totalPessoas = document.getElementById('totalPessoas');
  const btnSubmit = document.getElementById('btnSubmit');
  const btnCancel = document.getElementById('btnCancel');
  const btnLimparTudo = document.getElementById('btnLimparTudo');
  const pessoaIdInput = document.getElementById('pessoaId');
  const telefoneInput = document.getElementById('telefone');
  const dataInput = document.getElementById('dataNascimento');
  
  // Configurações iniciais
  dataInput.max = new Date().toISOString().split('T')[0];
  telefoneInput.addEventListener('input', formatarTelefone);
  carregarPessoas();

  // Eventos
  form.addEventListener('submit', handleSubmit);
  btnCancel.addEventListener('click', resetForm);
  btnLimparTudo.addEventListener('click', handleLimparTudo);

  // Funções de manipulação de eventos
  function handleSubmit(e) {
    e.preventDefault();
    
    const pessoaData = {
      id: pessoaIdInput.value ? parseInt(pessoaIdInput.value) : null,
      nome: document.getElementById('nome').value,
      email: document.getElementById('email').value,
      telefone: telefoneInput.value,
      dataNascimento: dataInput.value
    };
    
    if (!validarEmail(pessoaData.email)) {
      showFeedback('Por favor, insira um e-mail válido!', 'error');
      return;
    }
    
    PessoaFactory.criarPessoa(pessoaData);
    showFeedback(`Pessoa ${pessoaIdInput.value ? 'atualizada' : 'cadastrada'} com sucesso!`, 'success');
    resetForm();
    carregarPessoas();
  }

  function handleLimparTudo() {
    if (confirm('Tem certeza que deseja excluir TODOS os registros? Esta ação não pode ser desfeita.')) {
      PessoaFactory.limparTudo();
      showFeedback('Todos os registros foram removidos!', 'success');
      carregarPessoas();
    }
  }

  // Funções auxiliares
  function formatarTelefone(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 11) value = value.substring(0, 11);
    
    if (value.length > 0) value = `(${value.substring(0,2)}) ${value.substring(2)}`;
    if (value.length > 10) value = `${value.substring(0,10)}-${value.substring(10)}`;
    
    e.target.value = value;
  }

  function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function carregarPessoas() {
    const pessoas = PessoaFactory.getPessoas();
    listaPessoas.innerHTML = '';
    totalPessoas.textContent = `${pessoas.length} ${pessoas.length === 1 ? 'registro' : 'registros'}`;
    
    if (pessoas.length === 0) {
      listaPessoas.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-inbox"></i>
          <h3>Nenhuma pessoa cadastrada</h3>
          <p>Preencha o formulário para adicionar pessoas</p>
        </div>`;
      return;
    }
    
    pessoas.forEach(pessoa => {
      const dataParts = pessoa.dataNascimento.split('-');
      const dataFormatada = `${dataParts[2]}/${dataParts[1]}/${dataParts[0]}`;
      
      const hoje = new Date();
      const nascimento = new Date(pessoa.dataNascimento);
      let idade = hoje.getFullYear() - nascimento.getFullYear();
      const mes = hoje.getMonth() - nascimento.getMonth();
      if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) idade--;
      
      const pessoaCard = document.createElement('div');
      pessoaCard.className = 'pessoa-card';
      pessoaCard.innerHTML = `
        <div class="pessoa-header">
          <div class="pessoa-name">${pessoa.nome}</div>
          <div class="pessoa-actions">
            <div class="action-btn edit-btn" data-id="${pessoa.id}">
              <i class="fas fa-edit"></i>
            </div>
            <div class="action-btn delete-btn" data-id="${pessoa.id}">
              <i class="fas fa-trash"></i>
            </div>
          </div>
        </div>
        <div class="pessoa-body">
          <div class="pessoa-info">
            <i class="fas fa-envelope"></i>
            <div class="info-content">
              <div class="info-label">E-mail</div>
              <div class="info-value">${pessoa.email}</div>
            </div>
          </div>
          <div class="pessoa-info">
            <i class="fas fa-phone"></i>
            <div class="info-content">
              <div class="info-label">Telefone</div>
              <div class="info-value">${pessoa.telefone}</div>
            </div>
          </div>
          <div class="pessoa-info">
            <i class="fas fa-birthday-cake"></i>
            <div class="info-content">
              <div class="info-label">Nascimento</div>
              <div class="info-value">${dataFormatada} (${idade} anos)</div>
            </div>
          </div>
        </div>
        <div class="pessoa-footer">
          <div>ID: ${pessoa.id}</div>
          <div>Cadastrado em: ${new Date(pessoa.id).toLocaleDateString()}</div>
        </div>
      `;
      listaPessoas.appendChild(pessoaCard);
    });
    
    // Adicionar eventos aos botões
    document.querySelectorAll('.edit-btn').forEach(btn => {
      btn.addEventListener('click', () => editarPessoa(parseInt(btn.dataset.id)));
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', () => excluirPessoa(parseInt(btn.dataset.id)));
    });
  }

  function editarPessoa(id) {
    const pessoa = PessoaFactory.buscarPessoa(id);
    if (pessoa) {
      document.getElementById('nome').value = pessoa.nome;
      document.getElementById('email').value = pessoa.email;
      telefoneInput.value = pessoa.telefone;
      dataInput.value = pessoa.dataNascimento;
      pessoaIdInput.value = pessoa.id;
      
      btnSubmit.innerHTML = '<i class="fas fa-sync-alt"></i> Atualizar Cadastro';
      btnCancel.classList.remove('hidden');
      showFeedback('Modo edição ativado.', 'success');
    }
  }

  function excluirPessoa(id) {
    if (confirm('Tem certeza que deseja excluir este registro?')) {
      PessoaFactory.excluirPessoa(id);
      carregarPessoas();
      showFeedback('Pessoa excluída com sucesso!', 'success');
      
      if (parseInt(pessoaIdInput.value) === id) resetForm();
    }
  }

  function resetForm() {
    form.reset();
    pessoaIdInput.value = '';
    btnSubmit.innerHTML = '<i class="fas fa-save"></i> Salvar Cadastro';
    btnCancel.classList.add('hidden');
  }

  function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `${type === 'success' ? 'feedback-success' : 'feedback-error'}`;
    setTimeout(() => {
      feedback.textContent = '';
      feedback.className = '';
    }, 4000);
  }
});