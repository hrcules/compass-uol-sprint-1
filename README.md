📝 Sistema de Cadastro - Scholarship Compass UOL

Um sistema web moderno e responsivo para cadastro e gerenciamento de pessoas, desenvolvido como parte do programa Scholarship Compass UOL - Inteligência Artificial para AWS.

🚀 Funcionalidades

✨ Principais Recursos

 Cadastro de Pessoas: Formulário completo com validação em tempo real
 Listagem Dinâmica: Visualização organizada de todas as pessoas cadastradas
 Sistema de Busca: Pesquisa por nome ou e-mail com resultados instantâneos
 Gerenciamento Individual: Exclusão de registros específicos com confirmação
 Limpeza em Massa: Opção para remover todos os dados com segurança
 Persistência Local: Dados salvos automaticamente no navegador
 Interface Responsiva: Adaptável a diferentes tamanhos de tela
 Notificações: Sistema de toast para feedback visual

🔧 Funcionalidades Técnicas

 Validação de Dados: E-mail, telefone e data de nascimento
 Cálculo de Idade: Automático baseado na data de nascimento
 Formatação Automática: Telefone e datas formatados automaticamente
 Prevenção de Duplicatas: Verificação de e-mail já cadastrado
 Modais de Confirmação: Para ações críticas como exclusão

🛠️ Tecnologias Utilizadas

 HTML5: Estrutura semântica e acessível
 CSS3: Design moderno com gradientes e animações
 JavaScript: Programação orientada a objetos
 LocalStorage: Persistência de dados no navegador
 Design Responsivo: Grid CSS e Flexbox

🎯 Como Usar

1. Cadastrar Nova Pessoa
 Preencha todos os campos obrigatórios
 O telefone será formatado automaticamente
 Clique em "Cadastrar" para salvar

2. Visualizar Cadastros
 Todas as pessoas aparecem na lista à direita
 O contador mostra o total de cadastros
 Informações incluem idade calculada automaticamente

3. Buscar Pessoas
 Use a barra de pesquisa para encontrar por nome ou e-mail
 Clique em "Buscar" ou pressione Enter
 Use "Listar Todos" para voltar à visualização completa

4. Gerenciar Dados
 Excluir Individual: Botão 🗑️ em cada registro
 Limpar Todos: Remove todos os dados (com confirmação)
 Limpar Formulário: Reseta os campos de entrada

💻 Instalação e Execução

 Pré-requisitos
 Navegador web moderno (Chrome, Firefox, Safari, Edge)
 Servidor web local (opcional, mas recomendado)

🏗️ Arquitetura do Código

Classes Principais

Pessoa
 Representa uma pessoa cadastrada
 Métodos para cálculo de idade e formatação
 Geração automática de ID único

PessoaFactory
 Padrão Factory para criação de objetos Pessoa
 Centraliza a lógica de instanciação

GerenciadorCadastro
 Classe principal que gerencia toda a aplicação
 Controla eventos, validações e persistência
 Gerencia a interface e interações do usuário

Principais Métodos
 cadastrarPessoa(): Adiciona nova pessoa ao sistema
 buscarPessoas(): Implementa funcionalidade de busca
 validarDados(): Valida informações antes do cadastro
 salvarDados() / carregarDados(): Persistência no localStorage

🎨 Design e UX

Características Visuais
 Gradientes Modernos: Cores azul e roxo para um visual profissional
 Cards Interativos: Efeitos hover e transições suaves
 Layout Responsivo: Adaptação automática para mobile e desktop
 Tipografia Clara: Fonte Segoe UI para melhor legibilidade

 Experiência do Usuário
 Feedback Visual: Toasts coloridos para diferentes tipos de mensagem
 Confirmações: Modais para ações destrutivas
 Formatação Automática: Campos se ajustam conforme digitação
 Estados Vazios: Mensagens orientativas quando não há dados

📱 Responsividade

O sistema é totalmente responsivo e se adapta a:

 Desktop: Layout em duas colunas
 Tablet: Ajustes de espaçamento e botões
 Mobile: Layout em coluna única com otimizações touch

🔒 Validações Implementadas

 Nome: Campo obrigatório, não pode estar vazio
 E-mail: Formato válido e verificação de duplicatas
 Telefone: Formatação automática (10 ou 11 dígitos)
 Data de Nascimento: Não pode ser futura ou anterior a 1900

🤝 Contribuição

Este projeto foi desenvolvido como parte do programa educacional Scholarship Compass UOL. Sugestões e melhorias são bem-vindas!

📄 Licença

Este projeto é parte do programa educacional e está disponível para fins de aprendizado.

👨‍💻 Desenvolvedor

Desenvolvido como projeto prático do programa Scholarship Compass UOL - Inteligência Artificial para AWS.

👨‍💼 Autor

Darysthon Guimarães Leite Mamede
