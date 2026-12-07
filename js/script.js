// 1. Mensagem de boas-vindas (muda conforme o horário)
var titulo = document.getElementById("boasVindas");
var hora = new Date().getHours();
var saudacao;

if (hora < 12) {
  saudacao = "Bom dia";
} else if (hora < 18) {
  saudacao = "Boa tarde";
} else {
  saudacao = "Boa noite";
}

titulo.textContent = saudacao + "! Eu sou o Gabriel";


// 2. Data e horário (atualiza a cada segundo)
var dataHora = document.getElementById("dataHora");

function mostrarDataHora() {
  var agora = new Date();
  dataHora.textContent = agora.toLocaleDateString("pt-BR") + " - " + agora.toLocaleTimeString("pt-BR");
}

mostrarDataHora();
setInterval(mostrarDataHora, 1000);


// 3. Botão para alterar o tema (claro / escuro)
var botaoTema = document.getElementById("botaoTema");

function atualizarBotaoTema() {
  if (document.body.classList.contains("escuro")) {
    botaoTema.textContent = "Tema claro";
  } else {
    botaoTema.textContent = "Tema escuro";
  }
}

// lembra o tema escolhido na última visita
if (localStorage.getItem("tema") === "escuro") {
  document.body.classList.add("escuro");
}
atualizarBotaoTema();

botaoTema.addEventListener("click", function () {
  document.body.classList.toggle("escuro");
  atualizarBotaoTema();

  if (document.body.classList.contains("escuro")) {
    localStorage.setItem("tema", "escuro");
  } else {
    localStorage.setItem("tema", "claro");
  }
});


// 4. Aumentar e diminuir o tamanho do texto
var tamanho = 16;

document.getElementById("botaoMais").addEventListener("click", function () {
  if (tamanho < 24) {
    tamanho = tamanho + 2;
    document.body.style.fontSize = tamanho + "px";
  }
});

document.getElementById("botaoMenos").addEventListener("click", function () {
  if (tamanho > 12) {
    tamanho = tamanho - 2;
    document.body.style.fontSize = tamanho + "px";
  }
});


// 5. Formulário com validação e confirmação
var formulario = document.getElementById("formulario");
var resposta = document.getElementById("resposta");
var lista = document.getElementById("listaMensagens");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  var nome = document.getElementById("nome").value.trim();
  var email = document.getElementById("email").value.trim();
  var mensagem = document.getElementById("mensagem").value.trim();

  resposta.className = "erro";

  if (nome === "") {
    resposta.textContent = "Preencha o campo nome.";
    return;
  }

  if (email === "") {
    resposta.textContent = "Preencha o campo e-mail.";
    return;
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    resposta.textContent = "Digite um e-mail válido.";
    return;
  }

  if (mensagem === "") {
    resposta.textContent = "Escreva uma mensagem.";
    return;
  }

  // Tudo certo: mensagem de confirmação
  resposta.className = "sucesso";
  resposta.textContent = "Obrigado, " + nome + "! Sua mensagem foi enviada.";

  // 6. DOM: cria um novo item na lista de mensagens enviadas
  var item = document.createElement("li");
  item.textContent = nome + " (" + email + "): " + mensagem;
  lista.appendChild(item);

  formulario.reset();
});


// ===== 7. Consulta de CEP com a API ViaCEP =====
var formCep = document.getElementById("formCep");
var campoCep = document.getElementById("campoCep");
var carregando = document.getElementById("carregando");
var mensagemCep = document.getElementById("mensagemCep");
var resultadoCep = document.getElementById("resultadoCep");

formCep.addEventListener("submit", function (evento) {
  evento.preventDefault();
  consultarCep();
});

async function consultarCep() {
  // deixa só os números (remove traço, espaços, etc.)
  var cep = campoCep.value.replace(/\D/g, "");

  // limpa a consulta anterior
  mensagemCep.textContent = "";
  resultadoCep.hidden = true;

  // validação: o CEP precisa ter 8 números
  if (cep.length !== 8) {
    mensagemCep.className = "erro";
    mensagemCep.textContent = "CEP inválido. Digite os 8 números do CEP.";
    return;
  }

  carregando.hidden = false; // mostra "Carregando..."

  try {
    var resposta = await fetch("https://viacep.com.br/ws/" + cep + "/json/");

    if (!resposta.ok) {
      throw new Error("Resposta com erro: " + resposta.status);
    }

    var dados = await resposta.json(); // transforma o JSON em objeto

    // quando o CEP não existe, a API devolve { "erro": true }
    if (dados.erro) {
      mensagemCep.className = "erro";
      mensagemCep.textContent = "CEP não encontrado.";
    } else {
      document.getElementById("resCep").textContent = dados.cep;
      document.getElementById("resLogradouro").textContent = dados.logradouro;
      document.getElementById("resBairro").textContent = dados.bairro;
      document.getElementById("resCidade").textContent = dados.localidade;
      document.getElementById("resEstado").textContent = dados.uf;
      resultadoCep.hidden = false;
    }
  } catch (erro) {
    // falha de comunicação (sem internet, API fora do ar...)
    mensagemCep.className = "erro";
    mensagemCep.textContent = "Não foi possível consultar o CEP. Verifique sua conexão e tente novamente.";
    console.log(erro);
  }

  carregando.hidden = true; // esconde o "Carregando..."
}
