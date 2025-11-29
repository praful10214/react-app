// ---------- Validation regex patterns ----------
const regex = {
  name: /^[A-Za-z\s]{2,50}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^\d{10}$/,
  password: /^(?=.*[A-Z])(?=.*\d).{8,}$/,
};

// ---------- LocalStorage helpers ----------
const STORAGE_KEY = "users_list_v1";

function getData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch (e) {
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ---------- DOM elements ----------
const form = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");
const editIndexInput = document.getElementById("editIndex");
const tableBody = document.querySelector("#dataTable tbody");

const errName = document.getElementById("errName");
const errEmail = document.getElementById("errEmail");
const errPhone = document.getElementById("errPhone");
const errPassword = document.getElementById("errPassword");

// ---------- Validation ----------
function validateAll({ name, email, phone, password }) {
  const errors = {};
  if (!regex.name.test(name.trim()))
    errors.name = "Enter a valid name (letters and spaces only, 2–50 chars).";
  if (!regex.email.test(email.trim())) errors.email = "Enter a valid email.";
  if (!regex.phone.test(phone.trim())) errors.phone = "Phone must be 10 digits.";
  if (!regex.password.test(password))
    errors.password =
      "Password must be 8+ chars, include 1 uppercase and 1 number.";
  return errors;
}

function clearErrors() {
  errName.textContent = "";
  errEmail.textContent = "";
  errPhone.textContent = "";
  errPassword.textContent = "";
}

function showErrors(errors) {
  clearErrors();
  if (errors.name) errName.textContent = errors.name;
  if (errors.email) errEmail.textContent = errors.email;
  if (errors.phone) errPhone.textContent = errors.phone;
  if (errors.password) errPassword.textContent = errors.password;
}

// ---------- CRUD ----------
function addUser(user) {
  const list = getData();
  list.push(user);
  saveData(list);
  showData();
}

function updateUser(index, user) {
  const list = getData();
  if (index >= 0 && index < list.length) {
    list[index] = user;
    saveData(list);
    showData();
  }
}

function deleteUser(index) {
  const list = getData();
  if (confirm("Delete this user?")) {
    list.splice(index, 1);
    saveData(list);
    showData();
  }
}

function editUser(index) {
  const list = getData();
  const u = list[index];
  nameInput.value = u.name;
  emailInput.value = u.email;
  phoneInput.value = u.phone;
  passwordInput.value = u.password;
  editIndexInput.value = index;
  document.getElementById("submitBtn").textContent = "Update";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Display ----------
function showData() {
  const list = getData();
  tableBody.innerHTML = "";

  if (!list.length) {
    tableBody.innerHTML = `<tr><td colspan="5" class="muted">No users saved yet.</td></tr>`;
    return;
  }

  list.forEach((u, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td>${escapeHtml(u.name)}</td>
      <td>${escapeHtml(u.email)}</td>
      <td>${escapeHtml(u.phone)}</td>
      <td class="actions">
        <button onclick="editUser(${idx})">Edit</button>
        <button onclick="deleteUser(${idx})">Delete</button>
      </td>
    `;
    tableBody.appendChild(tr);
  });
}

// Prevent XSS
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// ---------- Form handling ----------
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const payload = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    password: passwordInput.value,
  };

  const errors = validateAll(payload);
  if (Object.keys(errors).length) {
    showErrors(errors);
    return;
  }

  const editIndex = Number(editIndexInput.value);
  if (editIndex >= 0) {
    updateUser(editIndex, payload);
    editIndexInput.value = -1;
    document.getElementById("submitBtn").textContent = "Save";
  } else {
    addUser(payload);
  }

  form.reset();
  clearErrors();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  form.reset();
  editIndexInput.value = -1;
  clearErrors();
  document.getElementById("submitBtn").textContent = "Save";
});

showData();
