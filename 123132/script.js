const lista = document.getElementById("listaTarefas");
const botao = document.getElementById("add");
const nomes = document.getElementById("nome");
const emails = document.getElementById("email");

const URL =
  "https://crudcrud.com/api/f52b38cb912c4dab99f78bdfeeb46982/clientes";

fetch(URL)
  .then((response) => response.json())
  .then((resposta) => {
    resposta.forEach((cliente) => {
      const item = document.createElement("li");

      item.innerHTML = `
        ${cliente.nome} - ${cliente.email}
        <button onclick="remover('${cliente._id}')">Remover</button>
      `;

      lista.appendChild(item);
    });
  });

botao.addEventListener("click", () => {
  const nome = nomes.value;
  const email = emails.value;

  if (!nome || !email) {
    alert("Preencha nome e email");
    return;
  }

  fetch(URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nome: nome,
      email: email,
    }),
  }).then(() => {
    location.reload();
  });
});

function remover(id) {
  fetch(`${URL}/${id}`, {
    method: "DELETE",
  }).then(() => {
    location.reload();
  });
}
