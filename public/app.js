async function fetchContacts(query = "") {
  const res = await fetch(`/api/contacts${query}`);
  return res.json();
}

async function init() {
  const list = document.getElementById("contacts-list");
  const form = document.getElementById("contact-form");
  const search = document.getElementById("search");

  async function render() {
    const q = search.value.trim();
    const contacts = await fetchContacts(q ? `?name=${encodeURIComponent(q)}` : "");
    list.innerHTML = "";
    contacts.forEach((c) => {
      const li = document.createElement("li");
      li.className = "contact";
      li.innerHTML = `<div>
        <strong>${c.name}</strong>
        <div class="small">${c.phone} ${c.email ? "| " + c.email : ""} ${c.city ? "| " + c.city : ""}</div>
      </div>
      <div class="actions">
        <button data-id="${c.id}" class="delete">Удалить</button>
      </div>`;
      list.appendChild(li);
    });
    list.querySelectorAll(".delete").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const id = btn.dataset.id;
        await fetch(`/api/contacts/${id}`, { method: "DELETE" });
        render();
      });
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const city = document.getElementById("city").value.trim();
    await fetch("/api/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, email, city }),
    });
    form.reset();
    render();
  });

  search.addEventListener("input", () => setTimeout(render, 0));

  render();
}

document.addEventListener("DOMContentLoaded", init);
