function gerarTabuada(tipo) {
    // pega o valor que o usuário digitou
    let num = parseFloat(document.getElementById('num').value);    
    let resultado = document.getElementById('resultado'); 
    
    // verifica se o usuário digitou o numero
    if (isNaN(num)) {        
        resultado.innerText = "Por favor, digite o numero para gerar a tabuada! ❌";
        document.body.style.backgroundColor = "#ffebee"; 
        resultado.style.color = "#c62828";        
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
}
function limpar(){
   document.getElementById('num').value = ""; 
    let resultado = document.getElementById('resultado'); 
    resultado.innerHTML = "";
    document.body.style.backgroundColor = ""; 
    resultado.style.color = "";
}
function toggleDarkMode() {
   document.body.classList.toggle("dark-mode");
}