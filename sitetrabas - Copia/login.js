// Simulação simples de login (sem banco de dados)
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
  
    const email = document.getElementById('email').value.trim();
    const senha = document.getElementById('senha').value.trim();
  
    if (email === "admin@loja.com" && senha === "1234") {
      alert("Login realizado com sucesso!");
      window.location.href = "index.html"; 
    } else {
      alert("E-mail ou senha incorretos!");
    }
  });
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault(); 
    window.location.href = "index.html";
  });
  