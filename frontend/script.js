const loadUsersButton = document.getElementById("load-users-button");
const status = document.getElementById("status");
const usersList = document.getElementById("users-list");

async function loadUsers() {
  status.textContent = "Loading users...";
  usersList.innerHTML = "";

  try {
    const response = await fetch("http://localhost:8000/users");

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const users = await response.json();

    if (!Array.isArray(users)) {
      throw new Error("Backend did not return a users array");
    }

    users.forEach((user) => {
      const item = document.createElement("li");
      item.textContent = `${user.id} - ${user.name}`;
      usersList.appendChild(item);
    });

    status.textContent = `Loaded ${users.length} users`;
  } catch (error) {
    status.textContent = `Error: ${error.message}`;
  }
}

loadUsersButton.addEventListener("click", loadUsers);
loadUsers();
