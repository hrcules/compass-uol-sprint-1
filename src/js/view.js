import { AdminSystem } from "./system.js";

const adminSystem = new AdminSystem();

const nameInput = document.querySelector("#name");
const telInput = document.querySelector("#tel");
const emailInput = document.querySelector("#email");
const birthDateInput = document.querySelector("#birthDate");

const dashboardScreen = document.querySelector("#dashboardContainer");
const registerScreen = document.querySelector("#registerForm");

function loadDashboard() {
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const value = JSON.parse(localStorage.getItem(key));

        createProfileBox(value);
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
                adminSystem.delete(data.email);

                const profileBox = btn.closest("#userContainer");
                profileBox.remove();
            }
        })
    })

    dashboardScreen.appendChild(profileContainer);
}

registerScreen.addEventListener("submit", (event) => {
    event.preventDefault();
    adminSystem.register(nameInput.value, birthDateInput.value, telInput.value, emailInput.value);

    registerScreen.reset();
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