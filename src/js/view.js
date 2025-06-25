import { AdminSystem } from "./system.js";

const adminSystem = new AdminSystem();

const nameInput = document.querySelector("#name");
const telInput = document.querySelector("#tel");
const emailInput = document.querySelector("#email");
const birthDateInput = document.querySelector("#birthDate");

const dashboardScreen = document.querySelector("#dashboardContainer");
const registerScreen = document.querySelector("#registerForm");

function loadDashboard() {
    dashboardScreen.innerHTML = "";
    const accounts = adminSystem.getAccounts();

    if (accounts.length == 0) {
        dashboardScreen.innerHTML = "<span>Nenhum usuário cadastrado</span>";
    } else {
        accounts.forEach(acc => {
            createProfileBox(JSON.parse(acc));
        })
    }
}

function createProfileBox(data) {
    const template = document.querySelector("#userTemplate")
    const profileContainer = template.content.cloneNode(true);

    profileContainer.querySelector("#userData").querySelector("h4").innerHTML = data.name;
    profileContainer.querySelector("#userData").querySelector("p").innerHTML = data.email;

    profileContainer.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
            const action = btn.dataset.action;

            if (action == "delete") {
                const response = adminSystem.delete(data.email);

                if (response.error) {
                    alert(response.message);
                } else {
                    const profileBox = btn.closest("#userContainer");
                    profileBox.remove();
                }
            } else if (action == "edit") {
                editProfileBox(data);
            }
        })
    })

    dashboardScreen.appendChild(profileContainer);
}

function editProfileBox(data) {
    const template = document.querySelector("#editTemplate")
    const editContainer = template.content.cloneNode(true);

    const form = editContainer.querySelector("#editForm")

    const inputs = {
        "name": form.querySelector("#name"),
        "email": form.querySelector("#email"),
        "tel": form.querySelector("#tel"),
        "birthDate": form.querySelector("#birthDate")
    };

    inputs.name.value = data.name;
    inputs.email.value = data.email;
    inputs.tel.value = data.tel;
    inputs.birthDate.value = data.birthDate;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const response = adminSystem.update(data.email, {
            "name": inputs.name.value,
            "tel": inputs.tel.value,
            "birthDate": inputs.birthDate.value
        })

        if (response.error) {
            alert(error.message);
        } else {
            alert(`Os dados pertencentes à "${data.email}" foram atualizados.`)
            form.closest("#editContainer").remove();
            loadDashboard();
        }
    })

    document.body.appendChild(editContainer);
}

registerScreen.addEventListener("submit", (event) => {
    event.preventDefault();
    let response = adminSystem.register(nameInput.value, birthDateInput.value, telInput.value, emailInput.value);

    if (response.error) {
        alert(response.message);
    } else {
        alert("Cadastro feito com sucesso!")
        registerScreen.reset();
    }

})

document.querySelectorAll(".navBtn").forEach((element) => {
    element.addEventListener("change", () => {
        const screenValue = element.value;
        if (screenValue == "register") {
            dashboardScreen.style.display = "none";
            registerScreen.style.display = "block";
        } else if (screenValue == "dashboard") {
            dashboardScreen.style.display = "block";
            registerScreen.style.display = "none";
            loadDashboard();
        }
    })
})

document.addEventListener("DOMContentLoaded", () => {
    dashboardScreen.style.display = "none";
})