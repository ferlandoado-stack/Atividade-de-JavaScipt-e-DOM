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



let campoIdade = document.querySelector("#idade");
let btnVerificar = document.querySelector("#verificar");
let mensagemIdade = document.querySelector("#resultado");


btnVerificar.addEventListener("click", function() {

    
    let numeroIdade = Number(campoIdade.value);

   
    if (campoIdade.value === "") {
        mensagemIdade.textContent = "Digite sua idade!";
        mensagemIdade.style.color = "orange";
    }

  
    else if (numeroIdade >= 18) {
        mensagemIdade.textContent = "Acesso liberado!";
        mensagemIdade.style.color = "green";
    }

    else {
        mensagemIdade.textContent = "Acesso negado!";
        mensagemIdade.style.color = "red";
    }

});




let btnAdicionar = document.querySelector("#adicionar");
let listaItens = document.querySelector("#lista");


btnAdicionar.addEventListener("click", function() {

   
    let novoItem = document.createElement("li");

   
    novoItem.textContent = "Novo item";

 
    listaItens.appendChild(novoItem);

});




let campoItem = document.querySelector("#item");
let btnAdicionarItem = document.querySelector("#adicionar");
let listaTarefas = document.querySelector("#lista");


btnAdicionarItem.addEventListener("click", function() {

   
    let textoItem = campoItem.value.trim();

  
    if (textoItem === "") {
        alert("Digite um item antes de adicionar!");
        return;
    }

  
    let novoItem = document.createElement("li");

  
    novoItem.textContent = textoItem;

   
    listaTarefas.appendChild(novoItem);

    
    campoItem.value = "";


    novoItem.addEventListener("click", function() {

        novoItem.remove();

    });

});



let formulario = document.querySelector("#formulario");
let campoNome = document.querySelector("#nome");
let mensagemFormulario = document.querySelector("#feedback");


formulario.addEventListener("submit", function(event) {

    
    event.preventDefault();

   
    let nomeUsuario = campoNome.value.trim();

    
    mensagemFormulario.textContent =
        "Cadastro realizado com sucesso! Bem-vindo, " + nomeUsuario + "!";

});