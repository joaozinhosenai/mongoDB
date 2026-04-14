const api = "http://localhost:3000/pessoas";

async function carregar() {
  const res = await fetch(api);
  const pessoas = await res.json();

  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  pessoas.forEach(p => {
    lista.innerHTML += `
      <li>
        ${p.nome} - ${p.email}
        <button onclick="editar('${p._id}', '${p.nome}', '${p.email}')">Editar</button>
        <button onclick="deletar('${p._id}')">Excluir</button>
      </li>
    `;
  });
}

async function salvar() {
  const id = document.getElementById("id").value;
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  const dados = { nome, email };

  if (id) {
    await fetch(`${api}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    });
  } else {
    await fetch(api, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados)
    });
  }

  limpar(); // limpa os input
  carregar(); // atualiza a lista automaticamente
}

function editar(id, nome, email) {
  document.getElementById("id").value = id;
  document.getElementById("nome").value = nome;
  document.getElementById("email").value = email;
}

async function deletar(id) {
  await fetch(`${api}/${id}`, { method: "DELETE" });
  carregar();
}

function limpar() {
  document.getElementById("id").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("email").value = "";
}

carregar(); // atualiza a lista de pessoas