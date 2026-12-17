/*
//função console.log e Math.random() 
console.log(Math.random());

// console.log e startsWith()
console.log("Jessica".startsWith("J") + " Jessica começa com J e " + "Limana".startsWith("J") + " que Limana começa com J");
//console.log e Math.random()
console.log(Math.random()*1000);
//console.log e .length
console.log("O nome Jéssica Limana possui " + ("Jessica Limana".length -1)  + " letras");
//console.log e Math.random()
console.log(Math.random()*900+100);
//console.log e .toUpperCase()
console.log("jessica".toUpperCase());
////console.log, Math.random() e que não é função mas está aqui: % (restante da divisão) 
//Mostre no terminal o resto da divisão de número fracionado aleatório entre 1000 e 10000 por um número inteiro aleatório entre 10 e 100
console.log((Math.random()*9000+1000) % (Math.random()*90+10));

// console.log, .trim() e .length
//Escolha uma das linhas anteriores. Separe as strings dela, concatenando-as, e use uma função para todo seu texto ficar colado um no outro, sem espaço entre eles.
console.log("O ".trim() + "nome ".trim() + "Jéssica ".trim() + "Limana ".trim() + "possui ".trim() + ("Jessica Limana".length -1) + " letras".trim());

//console.log, Math.random(), Math.floor e Number.isInteger
//9) Mostre no terminal a soma de um número inteiro aleatório entre 1 e 10 e número fracionado aleatório entre 100 e 1000 e na mesma linha mostre no terminal se o número resultante é inteiro ou não (com uma frase antes desse resultado explicando ele).
*/
console.log("Esse valor é inteiro? " + Number.isInteger((Math.floor(Math.random()*9+1))+(Math.random()*900+100))+ " VALOR: " + (Math.floor(Math.random()*9+1))+(Math.random()*900+100));



