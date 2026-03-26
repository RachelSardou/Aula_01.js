 alert("Hello, world!");
 console.log("testeee");

 let nome = "Elton";
 let ano = 2025;

 console.log(nome);
 console.log(ano);
 console.log("Olá...", nome, "  estamos em", ano+1);

 let nome2 = prompt("Qual é o seu nome?");
 console.log(nome2);
 alert("Oláaaa" + nome2);

 let idade = prompt("Qual é a sua idade?")
 alert("Você nasceu no ano "+(2026-idade));

 let anonasc = prompt("Em que ano você nasceu?");

 let anoatual = 2026;

 let idade2 = anoatual - anonasc;
 console.log(anoatual, anonasc,idade2);

 alert("Você tem "+ idade2 + " de idade");

 if (idade2 >= 30) {
    alert("memento mori "+nome2);
 }
 else {
    alert("carpe diem"+nome2);
 }
 