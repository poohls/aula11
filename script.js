// Seleciona os elementos da página
const campo = document.getElementById("campo");
const botaoAdicionar = document.getElementById("botaoAdicionar");
const botaoLimpar = document.getElementById("botaoLimpar");
const mensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador");
const lista = document.getElementById("lista");

// Variável para controlar o timer da mensagem
let timerMensagem = null;

// Função para exibir mensagem e sumir após 3 segundos
function exibirMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = tipo; // "erro" ou "sucesso"

  // Cancela timer anterior se existir
  if (timerMensagem) clearTimeout(timerMensagem);

  // Limpa a mensagem após 3 segundos
  timerMensagem = setTimeout(() => {
    mensagem.textContent = "";
    mensagem.className = "";
  }, 3000);
}

// Função para atualizar o contador de produtos
function atualizarContador() {
  const total = lista.querySelectorAll("li").length;
  const comprados = lista.querySelectorAll("li.comprado").length;
  contador.textContent = `Total: ${total} produto(s) | Comprados: ${comprados}`;
}

// Função principal: adiciona um produto à lista
function adicionarProduto() {
  const texto = campo.value.trim();

  // Valida campo vazio
  if (texto === "") {
    exibirMensagem("Digite um produto antes de adicionar.", "erro");
    return;
  }

  // Impede produtos repetidos (ignora maiúsculas/minúsculas)
  const itens = lista.querySelectorAll("li .nome");
  for (const item of itens) {
    if (item.textContent.toLowerCase() === texto.toLowerCase()) {
      exibirMensagem("Esse produto já está na lista.", "erro");
      return;
    }
  }

  // Pega a data e hora atual
  const agora = new Date();
  const dataHora = agora.toLocaleString("pt-BR");

  // Cria o item da lista
  const li = document.createElement("li");

  // Checkbox para marcar como comprado
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.addEventListener("click", function (evento) {
    // Impede que o clique no checkbox propague para o li
    evento.stopPropagation();

    li.classList.toggle("comprado", checkbox.checked);
    atualizarContador();
  });

  // Nome do produto
  const nomeProduto = document.createElement("span");
  nomeProduto.className = "nome";
  nomeProduto.textContent = texto;

  // Data e hora da criação
  const spanData = document.createElement("span");
  spanData.className = "data-hora";
  spanData.textContent = dataHora;

  // Botão de remover
  const botaoRemover = document.createElement("button");
  botaoRemover.className = "remover";
  botaoRemover.textContent = "✕";
  botaoRemover.addEventListener("click", function (evento) {
    // Impede que o clique no botão propague para outros elementos
    evento.stopPropagation();

    lista.removeChild(li);
    atualizarContador();
  });

  // Monta o item
  li.appendChild(checkbox);
  li.appendChild(nomeProduto);
  li.appendChild(spanData);
  li.appendChild(botaoRemover);

  // Adiciona o item na lista
  lista.appendChild(li);

  // Limpa o campo e exibe mensagem de sucesso
  campo.value = "";
  exibirMensagem("Produto adicionado com sucesso!", "sucesso");

  // Coloca o foco de volta no campo
  campo.focus();

  atualizarContador();
}

// Função para limpar toda a lista
function limparTudo() {
  lista.innerHTML = "";
  atualizarContador();
  exibirMensagem("Lista limpa.", "sucesso");
}

// Eventos dos botões
botaoAdicionar.addEventListener("click", adicionarProduto);
botaoLimpar.addEventListener("click", limparTudo);

// Permite adicionar com a tecla Enter
campo.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    adicionarProduto();
  }
});
