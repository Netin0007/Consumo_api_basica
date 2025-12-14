const botao = document.getElementById("btnBuscar");
const lista = document.getElementById("listaUsuarios");
const loading = document.getElementById("loading");
const erro = document.getElementById("erro");

async function buscarUsuarios() {
  mostrarLoading(true);
  erro.textContent = "";
  lista.innerHTML = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Erro ao buscar dados");
    }

    const dados = await response.json();
    renderizarUsuarios(dados);

  } catch (error) {
    erro.textContent = "Ocorreu um erro ao carregar os dados.";
  } finally {
    mostrarLoading(false);
  }
}

// Função para mostrar os usuários na tela
function renderizarUsuarios(usuarios) {
  usuarios.forEach(usuario => {
    const li = document.createElement("li");
    li.textContent = `${usuario.name} - ${usuario.email}`;
    lista.appendChild(li);
  });
}

// Função para controlar o loading
function mostrarLoading(estado) {
  if (estado) {
    loading.classList.remove("hidden");
  } else {
    loading.classList.add("hidden");
  }
}

// Evento do botão
botao.addEventListener("click", buscarUsuarios);
