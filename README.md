# **CadSprint1 - Sistema de Cadastro Inteligente**  
*Projeto de avaliação para a Scholarship Compass UOL (Formação em IA para AWS)*  

## **📌 Visão Geral**  
Sistema web moderno e responsivo para **cadastro, busca e exclusão** de registros de usuários, desenvolvido como parte da avaliação da primeira sprint.  

---

## **🛠 Tecnologias Utilizadas**  
- **Frontend**: HTML5, CSS3, Bootstrap 5  
- **Backend**: JavaScript (LocalStorage para persistência de dados)  
- **Design**: Interface limpa e intuitiva  

---

## **🎯 Funcionalidades**  
### **1. Cadastro de Pessoas**  
- Formulário com campos obrigatórios (nome, e-mail, telefone, data de nascimento).  
- Validação básica de campos preenchidos.  

### **2. Busca e Exibição**  
- Campo de busca dinâmico (filtra por nome).  
- Tabela responsiva com todos os registros cadastrados.  

### **3. Exclusão**  
- Botão "Deletar" para remover registros individualmente.  
- Confirmação implícita (sem pop-up, mas com atualização instantânea).  

---

## **🚀 Como Usar**  
1. **Cadastrar**:  
   - Clique em "Cadastrar" → Preencha o formulário → "Enviar".  
   - *Todos os campos são obrigatórios.*  

2. **Buscar/Deletar**:  
   - Clique em "Buscar" → Digite no campo de pesquisa (filtra automaticamente).  
   - Use o botão **"Deletar"** ao lado de cada registro para remoção.  

---

## **⚠️ Limitações Conhecidas**  
| Problema | Descrição |  
|----------|-----------|  
| **Cadastro duplicado** | O sistema permite cadastrar pessoas idênticas. |  
| **Validação insuficiente** | Telefone e e-mail não são validados quanto à formatação. |  
| **Frontend básico** | Interface funcional, mas com oportunidades de melhoria em UX. |  

---

## **📌 Desafios Encontrados**  
- **Dificuldade com HTML/CSS**:  
  > *"Minha falta de afinidade com front-end consumiu grande parte do tempo, especialmente na implementação responsiva."*  

- **Validação de dados**:  
  *Futuras atualizações devem incluir regex para e-mail/telefone e prevenção de duplicatas.*  

---

## **🔮 Próximos Passos**  
- [ ] Implementar **validação de e-mail/telefone**.  
- [ ] Adicionar **confirmação antes de deletar**.  
- [ ] Implementar a função **modificar**.  
- [ ] Melhorias no **design**.  

---

## **✒️ Autor**  
**Cauê Marques**  
- [GitHub](https://github.com/MarquesSan) | [LinkedIn](https://www.linkedin.com/in/cau%C3%AA-marques-753407306/)  

---