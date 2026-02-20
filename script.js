// Espera o HTML carregar completamente
document.addEventListener("DOMContentLoaded", function() {

  const modal = document.getElementById("modalLogin");
  const btnLogin = document.querySelector(".btn-login");
  const btnFechar = document.querySelector(".fechar");
  const btnEntrar = document.querySelector(".modal-content button");
  const mensagem = document.getElementById("mensagemLogin");

  // Abrir modal
  btnLogin.addEventListener("click", function() {
    modal.style.display = "flex";
  });

  // Fechar modal
  btnFechar.addEventListener("click", function() {
    modal.style.display = "none";
    limparCampos();
  });

  // Fechar clicando fora
  window.addEventListener("click", function(e) {
    if (e.target === modal) {
      modal.style.display = "none";
      limparCampos();
    }
  });

  // Login
  btnEntrar.addEventListener("click", function() {
    const usuario = document.getElementById("usuario").value.trim();
    const senha = document.getElementById("senha").value.trim();

    if(usuario === "admin" && senha === "1234") {
      mensagem.style.color = "green";
      mensagem.innerText = "Login realizado com sucesso!";
      
      setTimeout(() => {
        modal.style.display = "none";
        alert("Bem-vindo ao sistema!");
        limparCampos();
      }, 1000);

    } else {
      mensagem.style.color = "red";
      mensagem.innerText = "Usuário ou senha inválidos.";
    }
  });

  function limparCampos() {
    document.getElementById("usuario").value = "";
    document.getElementById("senha").value = "";
    mensagem.innerText = "";
  }

});