//1. Usando var (forma mais antiga)
var idade = 25;
var nome ="Maria";
var estudante = true;

//2. Usando let (introduzindo no ES6)
let idade = 25;
let nome = "Maria";
let estudante = true;

//3. Usando const (para valores constantes)
const PI = 3.14159;
const NOME_EMPRESA = "TechSolutions";


//1.Tipos primitivos 
Number (Número)
Representa tanto números inteiros quanto decimais
let idade = 25; // Números inteiros 
let altura = 1.75 // numero decimal
let temperature = -5 // numero negativo

String (Texto)
representa sequência de caracteres (texto).
let nome ="João";
let sobrenome = "Silver";
let endereco = 'Rua das Flores, 123' // Templante string (ES6)

Boolean (Booleano)
Representa valores lógicos: verdadeiro (true) ou falso (false)
let estudante =true;
let aprovado = false;
undefined
representa uma variável que foi declarada, mas não recebeu um valore
let = cidade; // valor é undefined
Null 
Representa a ausência internacional de valor.
let telefone = null; // Explicitamente sem valor

2.Tipos Complexos 
//Array (Vetor)
//Coleção ordenada de valores.
let frutas = ["maça", "banana", "laranja"];
let numeros = [1, 2, 3, 4, 5];
let misturado = [1, "dois", true, null];

//Object 
//Coleção de pares chave-valor.
let pessoa = {
    nome: "Ana",
    idade: 30,
    profissão: "Desenvolvedora"
};

Verificando o Tipo de um Variavel

let idade = 25;
console.log(typeof idade);
 
let nome = "Maria";
console.log(typeof nome);




CONVERSÃO ENTRE TIPOS 
// De String para Number
let numeroTexto = "42";
let numero = Number (numeroTexto);
console.log(typeof numero); // "number"

let numero1 = parseInt(numeroTexto); // Para inteiros 
let numero2 = parseFloat(numeroTexto); // Para decimais

//De Number para String
let numero = 42;
let texto = String(numero); // "42" (texto)
// Alternativa
let texto2 = numero.toString(); // "42" (texto)
// Para Boolean
let valor = 1;
let booleano = Boolean(valor);//true
//Valores que convertem para false:
// 0; "", null, undefined, NaN, false

Exemplo Prático: Calculadora de idade

//declaração de variaveis 
const anoAtual = 2026; 
let anoNascimento = 1990;
//Calculadora a idade
let idade = anoAtual - anoNascimento;
//exibindo o resultado
console.log("Você tem" + idade + "anos.");

console.log(`Você tem ${idade} anos.`);



EXEMPLO PRÁTICO:
//CALCULADORA DE MÉDIA DE NOTAS
let nota1 = 8.5;
let nota2 = 7.0;
let nota3 = 9.5;

let média = (nota1 + nota2 + nota3) / 3;
console.log(`A média das notas é: ${media.toFixed(1)}`);

let pontos = 100;
console.log (`Pontuação inicial: ${pontos}`);
// O jogador ganhou 50 pontos 
pontos += 50; // Adiciona 50 pontos 
console.log(`Pontuaçao apos ganhar 50 pontos: ${pontos}`);
//O jogador perdeu 30 pontos
pontos-=30; // Subtrai 30 pontos
console.log(`Pontuação apos perder 30 pontos: ${pontos}`);