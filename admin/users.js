const table = document.getElementById("userTable");

function loadUsers() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  table.innerHTML = "";

  users.forEach((user, index) => {
    table.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${user.username}</td>
      </tr>
    `;
  });
}

loadUsers();