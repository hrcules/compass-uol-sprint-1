const createUser = (fullName, birthDate, phone, email) => {
  return {
    id: Date.now(),
    fullName,
    birthDate,
    phone,
    email,
  };
};

const saveUser = (user) => {
  const users = getUsers();

  users.push(user);
  localStorage.setItem("registeredUsers", JSON.stringify(users));
};

const getUsers = () => {
  const users = localStorage.getItem("registeredUsers");
  return users ? JSON.parse(users) : [];
};

const deleteUser = (id) => {
  let users = getUsers();
  users = users.filter((user) => user.id !== id);

  localStorage.setItem("registeredUsers", JSON.stringify(users));
  displayUsers(getUsers());
};

const displayUsers = (users) => {
  const userListDiv = document.getElementById("userList");
  userListDiv.innerHTML = "";

  if (users.length === 0) {
    userListDiv.innerHTML = "<p>Nenhum usuário encontrado.</p>"; // Mensagem genérica
    return;
  }

  users.forEach((user) => {
    const userDiv = document.createElement("div");
    userDiv.className = "user-card";

    let formattedDate = "Não fornecido";

    if (user.birthDate) {
      const parts = user.birthDate.split("-");
      const dateObject = new Date(parts[0], parts[1] - 1, parts[2]);

      if (!isNaN(dateObject)) {
        formattedDate = new Intl.DateTimeFormat("pt-BR").format(dateObject);
      } else {
        formattedDate = "Data inválida";
      }
    }

    userDiv.innerHTML = `
            <p><strong>Nome:</strong> ${user.fullName}</p>
            <p><strong>Data de aniversário:</strong> ${formattedDate}</p>
            <p><strong>Telefone:</strong> ${user.phone}</p>
            <p><strong>Email:</strong> ${user.email}</p>
            <button onclick="deleteUser(${user.id})">Excluir</button>
        `;
    userListDiv.appendChild(userDiv);
  });
};

document
  .getElementById("registrationForm")
  .addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value;
    const birthDate = document.getElementById("birthDate").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;

    const newUser = createUser(fullName, birthDate, phone, email);
    saveUser(newUser);

    displayUsers(getUsers());

    document.getElementById("registrationForm").reset();
  });

const searchPerName = () => {
  const searchTerm = document.getElementById("searchBar").value.toLowerCase();
  const allUsers = getUsers();
  const filteredUsers = allUsers.filter((user) =>
    user.fullName.toLowerCase().includes(searchTerm)
  );
  displayUsers(filteredUsers);
};

document
  .getElementById("searchButton")
  .addEventListener("click", searchPerName);

document.getElementById("searchBar").addEventListener("input", (event) => {
  if (event.target.value === "") {
    displayUsers(getUsers());
  }
});

document.addEventListener("DOMContentLoaded", () => {
  displayUsers(getUsers());
});
