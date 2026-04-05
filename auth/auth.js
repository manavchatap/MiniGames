const adminData = {
  username: "admin",
  password: "1234",
  role: "admin"
};


function signup() {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const exists = users.find(u => u.username === username);

  if (exists) {
    alert("User already exists!");
    return;
  }

  users.push({
    username,
    password,
    role: "user"
  });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful!");
  window.location.href = "login.html";
}

// 🔹 Login
function login() {
  const username = document.getElementById("loginUser").value;
  const password = document.getElementById("loginPass").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // 🔹 Check Admin First
  if (username === adminData.username && password === adminData.password) {
    localStorage.setItem("currentUser", JSON.stringify(adminData));
    window.location.href = "../admin/admin-dashboard.html";
    return;
  }

  // 🔹 Check Normal Users
  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    alert("Invalid credentials!");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));

  // 👉 USER goes to MAIN WEBSITE
  window.location.href = "index.html";
}

// 🔹 Logout
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "../auth/login.html";
}
// 🔹 Protect Pages
function checkAdmin() {
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user || user.role !== "admin") {
    window.location.href = "../auth/login.html";
  }
}