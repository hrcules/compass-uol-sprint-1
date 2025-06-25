import { AdminSystem } from "./system.js";

const adminSystem = new AdminSystem();

const nameInput = document.querySelector("#name");
const telInput = document.querySelector("#tel");
const emailInput = document.querySelector("#email");
const birthDateInput = document.querySelector("#birthDate");

const dashboardScreen = document.querySelector("#dashboardContainer");
const registerScreen = document.querySelector("#registerForm");

function loadDashboard() {
    const accounts = adminSystem.getAccounts();
    accounts.forEach(acc => {
        createProfileBox(JSON.parse(acc));
    })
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

            }
        })
    })

    dashboardScreen.appendChild(profileContainer);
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