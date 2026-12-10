let idade=15;
if(idade>= 18 ){
    console.log("Você é maior de idade");
} else if(idade>12 && idade<18){
    console.log("Você é um adolescente");
} else (idade<12) 
    console.log("Você é uma criança");


    for(i=1 ; i<=10 ;i++){
        console.log(i);
    }


let listas= [ "Carro", "Caminhonete" , "Celular", "Bicicleta"];

listas.forEach((item )=> {

    console.log(item );
    

}); 


let titulo = document.querySelector("h2");

// Selecionar o botão
let botao = document.querySelector("button");

// Adicionar evento de clique
botao.addEventListener("click", function() {

    // Alterar o texto do título
    titulo.textContent = "O texto foi alterado com sucesso!";

});



let caixa = document.querySelector(".caixa");


let botao1 = document.querySelector("#botao1");

botao1.addEventListener("click", function() {

  
    caixa.classList.toggle("ativa");

});





let campo = document.querySelector("#campo");
let botao2 = document.querySelector("#botao2");
let resultado1 = document.querySelector("#resultado1");


botao2.addEventListener("click", function() {

    
    let texto = campo.value;

    
    resultado1.textContent = texto;

});


// Selecionar os elementos
let campoIdade = document.querySelector("#idade");
let btnVerificar = document.querySelector("#verificar");
let mensagemIdade = document.querySelector("#resultado");

// Evento de clique
btnVerificar.addEventListener("click", function() {

    // Capturar e converter o valor
    let numeroIdade = Number(campoIdade.value);

    // Verificar se o campo está vazio
    if (campoIdade.value === "") {
        mensagemIdade.textContent = "Digite sua idade!";
        mensagemIdade.style.color = "orange";
    }

    // Verificar a idade
    else if (numeroIdade >= 18) {
        mensagemIdade.textContent = "Acesso liberado!";
        mensagemIdade.style.color = "green";
    }

    else {
        mensagemIdade.textContent = "Acesso negado!";
        mensagemIdade.style.color = "red";
    }

});



// Selecionar os elementos
let btnAdicionar = document.querySelector("#adicionar");
let listaItens = document.querySelector("#lista");

// Evento de clique
btnAdicionar.addEventListener("click", function() {

    // Criar um novo elemento li
    let novoItem = document.createElement("li");

    // Definir o texto do elemento
    novoItem.textContent = "Novo item";

    // Adicionar o elemento dentro da lista
    listaItens.appendChild(novoItem);

});



// Selecionar os elementos
let campoItem = document.querySelector("#item");
let btnAdicionarItem = document.querySelector("#adicionar");
let listaTarefas = document.querySelector("#lista");

// Evento de clique
btnAdicionarItem.addEventListener("click", function() {

    // Capturar o texto digitado
    let textoItem = campoItem.value.trim();

    // Verificar se o campo está vazio
    if (textoItem === "") {
        alert("Digite um item antes de adicionar!");
        return;
    }

    // Criar um novo elemento li
    let novoItem = document.createElement("li");

    // Colocar o texto dentro do li
    novoItem.textContent = textoItem;

    // Adicionar o li na lista
    listaTarefas.appendChild(novoItem);

    // Limpar o campo de texto
    campoItem.value = "";

    // Remover o item ao clicar nele
    novoItem.addEventListener("click", function() {

        novoItem.remove();

    });

});


// Selecionar os elementos
let formulario = document.querySelector("#formulario");
let campoNome = document.querySelector("#nome");
let mensagemFormulario = document.querySelector("#feedback");

// Detectar o envio do formulário
formulario.addEventListener("submit", function(event) {

    // Impedir o recarregamento da página
    event.preventDefault();

    // Capturar o nome digitado
    let nomeUsuario = campoNome.value.trim();

    // Exibir mensagem de confirmação
    mensagemFormulario.textContent =
        "Cadastro realizado com sucesso! Bem-vindo, " + nomeUsuario + "!";

});