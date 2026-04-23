const URL_SCRIPT = "https://script.google.com/macros/s/AKfycbzxpl5jmhXX-ZisCQAof8Wo9tQciZ3F96hFdi7ajm14UVaBsHDPD9Cn4PIHsnFJfAEl/exec";

const form = document.getElementById("formPedido");
const inputPreco = document.getElementById("inputPreco");

// Função para preencher o preço automaticamente ao clicar na foto
form.addEventListener("change", function(e) {
  if (e.target.name === "peca") {
    const precoSelecionado = e.target.getAttribute("data-preco");
    inputPreco.value = precoSelecionado;
  }
});

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  // Captura a peça selecionada corretamente
  const pecaSelecionada = form.querySelector('input[name="peca"]:checked').value;

  const dados = {
    nome:      form.nome.value,
    telefone:  form.telefone.value,
    endereco:  form.endereco.value,
    peca:      pecaSelecionada,
    tamanho:   form.tamanho.value,
    preco:     form.preco.value
    
  };

  const botao = form.querySelector("button");
  botao.textContent = "Enviando...";
  botao.disabled = true;

  try {
    // IMPORTANTE: Para o Google Apps Script, usamos o modo 'no-cors' ou 
    // garantimos que o script aceite JSON.
    await fetch(URL_SCRIPT, {
      method: "POST",
      mode: "no-cors", // Adicionado para evitar erros de segurança simples
      body: JSON.stringify(dados),
      headers: { "Content-Type": "application/json" }
    });

    document.getElementById("mensagem").textContent = "✅ Pedido enviado com sucesso!";
    form.reset();
    inputPreco.value = "";
  } catch (erro) {
    console.error(erro);
    document.getElementById("mensagem").textContent = "❌ Erro ao enviar. Tente novamente.";
  } finally {
    botao.textContent = "Enviar Pedido";
    botao.disabled = false;
  }
});
