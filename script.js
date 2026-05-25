function gerarTabuada(tipo) {
    // pega o valor que o usuário digitou
    let num = parseFloat(document.getElementById('num').value);    
    let resultado = document.getElementById('resultado'); 
    
    // verifica se o usuário digitou o numero
    if (isNaN(num)) {        
        resultado.innerText = "Por favor, digite o numero para gerar a tabuada! ❌";
       if (document.body.classList.contains("dark-mode")) {
        document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
        resultado.style.color = "#ff8a80"; // 🌟 Vermelho bem clarinho/pastel (perfeito para ler no escuro!)
    } else {
        document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
        resultado.style.color = "#c62828"; // Vermelho escuro
    } 
    
    document.querySelector('.container-resultado').style.display = 'block';
    document.getElementById('num').focus(); 
    return;
    } 

    // voltando a cor padrão caso tenha dado erro
    document.body.style.backgroundColor = ""; 
    resultado.style.color = "";

    // o resultado 
    let texto = "";

    // o laço de repetição
    for (let i = 1; i <= 10; i++) {
        if (tipo === 'S') {
            texto += `${num} + ${i} = ${num + i}<br>`; 
        }
        else if (tipo === 'DM') {
            texto += `${num} - ${i} = ${num - i}<br>`; 
        }
        else if (tipo === 'M') {
            texto += `${num} * ${i} = ${num * i}<br>`; 
        }
        else if (tipo === 'DV') {
            texto += `${num} / ${i} = ${(num / i).toFixed(1)}<br>`; 
        }
        else if (tipo === 'RD') {
            texto += `${num} % ${i} = ${num % i}<br>`; 
        }
    }

    // resultado na tela
    resultado.innerHTML = texto;
    // Caixinha branca so quando tiver resultado
    document.querySelector('.container-resultado').style.display = 'block';
}
function limpar(){
   document.getElementById('num').value = ""; 
    let resultado = document.getElementById('resultado'); 
    resultado.innerHTML = "";
    document.body.style.backgroundColor = ""; 
    resultado.style.color = "";
    document.getElementById('num').focus(); 
    document.querySelector('.container-resultado').style.display = 'none';  
}
function toggleDarkMode() {
    // 1. liga e desliga o modo noturno
   document.body.classList.toggle("dark-mode");
   // 2. Pega o botão lá no HTML pelo ID dele
    let botao = document.getElementById("btn-noturno");   
    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; //  o botão vira Sol
    } else {
        botao.innerText = "🌙"; // o botão vira Lua
    }
}