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


let listas=[ "Carro", "Caminhonete" , "Celular", "Bicicleta"];

listas.forEach((item , indice)=> {

    console.log("Nome: "   +item );
    console.log("Nome: "  +indice);

}); 