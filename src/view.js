function getRegisters() {
    return JSON.parse(localStorage.getItem("registers")) || [];
}

function showRegisters() {
    const listContainer = document.getElementById("registers-list");
    listContainer.innerHTML = "";

    const registers = getRegisters();

    if (registers.length === 0) {
        const msg = document.createElement("p");
        msg.textContent = "Nenhum cadastro encontrado.";
        msg.style.fontStyle = "italic";
        msg.style.color = "#555";
        listContainer.appendChild(msg);
        return;
    }

    registers.forEach((register, index) => {
        const div = document.createElement("div");
        div.classList.add("register");

        div.innerHTML = `
            <p><strong>Nome:</strong> ${register.name}</p>
            <p><strong>Nascimento:</strong> ${register.birth}</p>
            <p><strong>Telefone:</strong> ${register.phone}</p>
            <p><strong>Email:</strong> ${register.email}</p>
            <button onclick="deleteRegister(${index})">Deletar</button>
        `;

        listContainer.appendChild(div);

        if (index < registers.length - 1) {
            const hr = document.createElement("hr");
            listContainer.appendChild(hr);
        }
    });
}

function deleteRegister(index) {
    const registers = getRegisters();
    registers.splice(index, 1);
    localStorage.setItem("registers", JSON.stringify(registers));
    showRegisters();
}

window.onload = showRegisters;