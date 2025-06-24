function createRegister(name, birth, phone, email) {
    return {
        name: name,
        birth: birth,
        phone: phone,
        email: email
    };
}

function register() {
    const name = document.getElementById("full-name").value;
    const birth = document.getElementById("date-of-birth").value;
    const phone = document.getElementById("phone-number").value;
    const email = document.getElementById("email").value;

    const newRegister = createRegister(name, birth, phone, email);

    let list = JSON.parse(localStorage.getItem("registers")) || [];

    list.push(newRegister);

    localStorage.setItem("registers", JSON.stringify(list));

    document.getElementById("full-name").value = "";
    document.getElementById("date-of-birth").value = "";
    document.getElementById("phone-number").value = "";
    document.getElementById("email").value = "";

    alert("Cadastro concluído")
}