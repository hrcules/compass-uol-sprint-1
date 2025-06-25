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
    
    let maxId = 0;
    for (let i = 0; i < people.length; i++) {
        if (people[i].id > maxId) {
            maxId = people[i].id;
        }
    }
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

    let foundSomeone = false;
    people.forEach((person) => {
      if (person.name.toLowerCase().includes(filter.toLowerCase())) {
        foundSomeone = true;

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = person.name;
        row.appendChild(nameCell);

        const birthDateCell = document.createElement("td");
        const formattedDate = new Date(person.birthDate).toLocaleDateString("pt-BR", { timeZone: "UTC" });
        birthDateCell.textContent = formattedDate;
        row.appendChild(birthDateCell);

        const phoneCell = document.createElement("td");
        phoneCell.textContent = person.phone;
        row.appendChild(phoneCell);

        const emailCell = document.createElement("td");
        emailCell.textContent = person.email;
        row.appendChild(emailCell);
        
        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Deletar";
        deleteButton.className = "btn-delete";
        deleteButton.setAttribute("data-id", person.id);
        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        tableBody.appendChild(row);
      }
    });

    if (!foundSomeone) {
      const row = document.createElement("tr");
      const cell = document.createElement("td");
      cell.colSpan = 5;
      cell.textContent = "Nenhum dado encontrado."; 
      cell.style.textAlign = "center";
      row.appendChild(cell);
      tableBody.appendChild(row);
    }
  };

  const addPerson = () => {
    const name = nameInput.value.trim();
    const birthDate = birthDateInput.value;
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();

    const newPerson = createPerson(name, birthDate, phone, email);
    const people = getPeople();
    people.push(newPerson);
    savePeople(people);

    renderTable();
    registrationForm.reset();
    nameInput.focus();
  };

  const deletePerson = (id) => {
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
