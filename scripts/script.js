document.addEventListener("DOMContentLoaded", () => {
  const registrationForm = document.querySelector("#registration-form");
  const nameInput = document.querySelector("#name");
  const birthDateInput = document.querySelector("#birth-date");
  const phoneInput = document.querySelector("#phone");
  const emailInput = document.querySelector("#email");
  const filterInput = document.querySelector("#name-filter");
  const tableBody = document.querySelector("#people-list-body");

  const STORAGE_KEY = "registeredPeople";

  const generateNewId = () => {
    const people = getPeople();
    if (people.length === 0) {
      return 1; 
    }
    const maxId = Math.max(...people.map((person) => person.id));
    return maxId + 1;
  };

  const createPerson = (name, birthDate, phone, email) => {
    return {
      id: generateNewId(), 
      name,
      birthDate,
      phone,
      email,
    };
  };

  const getPeople = () => {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  };

  const savePeople = (people) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(people));
  };

  const renderTable = (filter = "") => {
    tableBody.innerHTML = "";
    const people = getPeople();
    const filteredPeople = people.filter((p) =>
      p.name.toLowerCase().includes(filter.toLowerCase())
    );

    if (filteredPeople.length === 0) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 5;
      cell.textContent = "Nenhum dado encontrado.";
      cell.style.textAlign = "center";
      row.appendChild(cell);
      tableBody.appendChild(row);
      return;
    }

    filteredPeople.forEach((person) => {
      const row = document.createElement("tr");
      const formattedDate = new Date(person.birthDate).toLocaleDateString("pt-BR", { timeZone: "UTC" });
      row.innerHTML = `
                <td>${person.name}</td>
                <td>${formattedDate}</td>
                <td>${person.phone}</td>
                <td>${person.email}</td>
                <td>
                    <button class="btn-delete" data-id="${person.id}">Deletar</button>
                </td>
            `;
      tableBody.appendChild(row);
    });
  };

  const addPerson = () => {
    console.log("Botão Salvar acionado");
    const name = nameInput.value.trim();
    const birthDate = birthDateInput.value;
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();

//    if (!name || !birthDate || !phone || !email) {
//      alert("Por favor, preencha todos os campos.");
//      return;
//    }

    const newPerson = createPerson(name, birthDate, phone, email);
    const people = getPeople();
    people.push(newPerson);
    savePeople(people);

    renderTable();
    registrationForm.reset();
    nameInput.focus();
  };

  const deletePerson = (id) => {
//    if (!confirm("Tem certeza que deseja deletar este registro?")) {
//       return;
//   }
    let people = getPeople();
    people = people.filter((p) => p.id !== id);
    savePeople(people);
    renderTable(filterInput.value);
  };

  registrationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addPerson();
  });

  filterInput.addEventListener("input", () => {
    renderTable(filterInput.value);
  });

  tableBody.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-delete")) {
      const idToDelete = Number(e.target.dataset.id);
      deletePerson(idToDelete);
    }
  });

  renderTable();
});
