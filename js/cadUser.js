const form = document.getElementById('cadastroForm');
const lista= document.getElementById('listaPessoas');

form.addEventListener('submit',(x) =>{
    x.preventDefault();

    const name=document.getElementById('nome');
    const dataNascimento=document.getElementById('dataNascimento');;
    const telefone=document.getElementById('telefone');
    const email=document.getElementById('email');

    function emailValido(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
    }

    function telefoneValido(telefone) {
    const regex = /^\(?\d{2}\)?[\s-]?\d{4,5}-?\d{4}$/;
    return regex.test(telefone);
    }

    if(!emailValido(email.value)){
    alert("Email Invalido.");
    return;
    }

    if(!telefoneValido(telefone.value)){
    alert("Telefone invalido. Use o formato correto ex: (xx)xxxx-xxxx");
    return;
    }

    const novaPessoa = criarPessoa(
        nome.value,
        dataNascimento.value,
        telefone.value,
        email.value
    );
    
    salvarPessoa(novaPessoa);
    mostrarPessoa();
    form.reset();
});