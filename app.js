import users from "./dats.js";

const tbodyEl = document.querySelector("#userList");
const formEl = document.querySelector("#c-user");
let editId = null;

function updateUi(users) {
  tbodyEl.innerHTML = "";
  users.forEach((user) => {
    tbodyEl.innerHTML += `
          <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td><span class="status-badge">${user.status}</span></td>
            <td>
              <button onclick="handleEdit(${user.id})" class="btn-edit">Tahrirlash</button>
              <button onclick="handleDelete(${user.id})" class="btn-delete">O'chirish</button>
            </td>
          </tr>
        `;
  });
}
updateUi(users);

window.handleDelete = function (id) {
  const index = users.findIndex((u) => u.id === id);
  users.splice(index, 1);
  updateUi(users);
};

window.handleEdit = function (id) {
  const user = users.find((u) => u.id === id);
  if (user) {
    formEl.elements["name"].value = user.name;
    formEl.elements["email"].value = user.email;
    formEl.elements["status"].checked = user.status === "active";
    editId = id;
    formEl.querySelector("button[type='submit']").textContent = "Saqlash";
  }
};

formEl.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = new FormData(formEl);
  const name = formData.get("name");
  const email = formData.get("email");
  const status = formData.get("status") === "on" ? "active" : "inactive";

  if (editId !== null) {
    const index = users.findIndex((u) => u.id === editId);
    users[index] = { ...users[index], name, email, status };
    editId = null;
    formEl.querySelector("button[type='submit']").textContent = "Qo'shish";
  } else {
    const newUser = {
      id: users.length ? users[users.length - 1].id + 1 : 1,
      name,
      email,
      status,
    };
    users.push(newUser);
  }

  updateUi(users);
  formEl.reset();
});
