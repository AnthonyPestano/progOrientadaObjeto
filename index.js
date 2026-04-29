/* eslint-disable no-console */
import { abrirConta } from './conta.js';
import { split } from './strings.js';
import { porta } from './porta.js';


console.log(split('a,b,c', ','));
console.log(split('teste'));

// Programação Procedimental (tudo é baseado em procedimentos (funções))
// POO: Programação Orientada a Objetos (Paradigma)
// Alan Kay: na XEROX PARC, tablet-like Dynabook
// Via um programa como um "sistema biológico".
// leanpub.com/poo

// Do que é formado um OBJETO: estado e comportamento.
// Estado: valor de todas as variáveis de um sistema
// Comportamento: o que é possível realizar sobre estas variáveis,
// transformando o estado
// Quantidade de detalhes: ABSTRAÇÃO

console.log(porta.trancada); // true
console.log(porta.aberta); // false
console.log(porta.fechada); // true

// door.open()
// abrir(porta);
// abrir é um COMPORTAMENTO da porta
porta.abrir(); // função do objeto: MÉTODO

console.log(porta.trancada); // true
console.log(porta.aberta); // false
console.log(porta.fechada); // true

porta.destrancar();

porta.abrir();

console.log('Fechada:', porta.trancada); // false
console.log('Aberta:', porta.aberta); // true
console.log('Fechada:', porta.fechada); // false

// função abrirConta cria (instancia) um objeto Conta
const contaA = abrirConta('12345678991', 100.00);

console.log('CPF de A:', contaA.cpf); // 12345678901
console.log('Saldo de A:', contaA.saldo); // 100.00

const contaB = abrirConta('09876543210', 200.00);
console.log('CPF de B:', contaB.cpf); // 09876543210
console.log('Saldo de B:', contaB.saldo); // 200.00

contaA.receberPix(200.00);
console.log('Saldo de A:', contaA.saldo); // 300.00

contaA.pagarPix(50.00);
console.log('Saldo de A:', contaA.saldo); // 250.00

contaA.pagarPix(500.00); // rejeitado (crédito insuficiente)
console.log('Saldo de A:', contaA.saldo); // 250.00


contaA.receberPix(1000.00); // 1250.00

contaA.pagarPix(500.00);
console.log('Saldo de A:', contaA.saldo); // 750.00

// objeto: invariante (saldo nunca é negativo)
// contaA.saldo = -20000;

console.log('Saldo de A:', contaA.saldo); // -20000
