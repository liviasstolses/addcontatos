const API_URL = "https://68bed4769c70953d96edc503.mockapi.io/api/alunos";

const form = document.getElementById("contactForm");
const contactsList = document.getElementById("contactsList");

// Buscar contatos da API
async function fetchContacts() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    renderContacts(data);
  } catch (err) {
    console.error("Erro ao buscar contatos:", err);
  }
}

// Renderizar lista
function renderContacts(contatos) {
  contactsList.innerHTML = "";
  contatos.forEach((ctt) => {
    const item = document.createElement("div");
    item.classList.add("contact-item");

    item.innerHTML = `
      <img src="${ctt.foto || "https://via.placeholder.com/50"}" alt="${ctt.nome}">
      <div class="info">
        <strong>${ctt.nome}</strong>
        <span>${ctt.cidade} - ${ctt.telefone}</span>
      </div>
    `;

    // Preencher formulário ao clicar
    item.addEventListener("click", () => {
      form.name.value = ctt.nome;
      form.city.value = ctt.cidade;
      form.phone.value = ctt.telefone;
      form.photo.value = ctt.foto;
    });

    contactsList.appendChild(item);
  });
}

// Adicionar contato
form.querySelector(".btn-add").addEventListener("click", async () => {
  const novoContato = {
    nome: form.name.value,
    cidade: form.city.value,
    telefone: form.phone.value,
    foto: form.photo.value || "https://via.placeholder.com/50",
  };

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoContato),
    });
    fetchContacts(); // Atualiza lista
    form.reset();
  } catch (err) {
    console.error("Erro ao adicionar contato:", err);
  }
});

// Inicializar
fetchContacts();
