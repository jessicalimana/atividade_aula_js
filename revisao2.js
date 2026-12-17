const nomeIlha = "     Ilha das Sombras    ";
let nomeExplorador = "     Jéssica         ";
nomeExplorador = nomeExplorador.trim().toUpperCase();
var codigoReliquia = "R-900";
codigoReliquia = "M-100";
const autenticacaoReliquia = codigoReliquia.startsWith("R");
const tamanhoMapa = nomeIlha.trim().length;
let sorte = Math.floor(Math.random()*3);
sorte = Math.floor(Math.random()*6+1);
let passos = 0;
let moedas = 10;
let energia = 12;
passos++;
//Mostre na tela que o explorador encontrou 5 moedas no chão usando interpolação e um texto antes e depois da variável.
moedas+= 5;
console.log(nomeExplorador + ", encontrou 5 moedas ficando com " + moedas + " moedas");
energia --;
console.log(nomeExplorador + ", cuidado, você deslizou em algumas pedras na descida, ficando com " + energia + " de energia")

energia -= sorte;
console.log();
console.log(nomeExplorador + ", uma armadilha de espinhos te acertou, te deixando com " + energia + " de energia");
console.log();
//Multiplique a quantidade de moedas do explorador pelo dobro do valor aleatório na variável que geramos anteriormente, escrevendo o nome da variável apenas uma vez.
moedas *= 2*sorte;
// Mostre na tela, usando concatenação, que o explorador encontrou a Pedra Filosofal nas profundezas de uma tumba perdida da ilha. Use a variável do nome do jogador e da ilha nessa linha de código. Precisa ter texto antes e depois da variável. Não pode ter mais de 1 espaço entre uma palavra e outra.
console.log(nomeExplorador + ", encontrou a Pedra Filosofal nas profundezas de uma tumba perdida na " + nomeIlha.trim() + ". Ficando com total de " + moedas + " moedas");
console.log();
moedas /= 3;
console.log(moedas);

// 21) Mostre na tela, usando interpolação, que na saída da tumba da ilha, o explorador ativa uma armadilha, passa por um perigo letal e no momento de fuga acaba perdendo a pedra filosofal e um terço do seu ouro, ficando com tanto de ouro.  Use a variável do nome do jogador e da ilha e a variável das moedas nessa linha de código. Não pode ter mais de 1 espaço entre uma palavra e outra. Faça com que pule uma linha no console depois desse texto sem escrever uma linha nova para isso.
console.log(`${nomeExplorador.toLowerCase()}, acaba de perder a pedra filosofal e 1/3 do seu ouro dentro da tumba da ${nomeIlha.trim()}, ficando com ${moedas}\n`);
//22) Conclusões da Expedição: Exiba uma mensagem, usando concatenação, informando o nome do explorador, o tamanho do mapa e se a relíquia é verdadeira ou falsa. Faça com que pule uma linha no console antes e depois desse texto.
console.log("Explorador: " + nomeExplorador.toLowerCase() + " o tamanho do mapa é de " + tamanhoMapa + " e a relíquia é verdadeira ou falsa? " + autenticacaoReliquia + "\n");
// 23) Exiba outra mensagem, usando interpolação, mostrando a sorte, a quantidade de moedas e de energia no final da aventura. Precisa ter texto antes e depois da variável.
console.log(`A sua sorte é de ${sorte} e você tem ${moedas} moedas, ficando com ${energia} de energia no final da aventura`);
//26) Adicione uma mensagem extra mostrando quantos caracteres tem o código da relíquia após remover os espaços adicionais.
console.log(`Código da relíquia possui ${codigoReliquia.trim().length} caracteres`);


