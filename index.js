import { unique, groupBy, sumBy } from './arrayUtils.js';

const numeros = [1, 2, 2, 3, 4, 4, 5];
console.log("Números únicos:", unique(numeros)); 

const nomes = ["Ana", "Bia", "Ana"];
console.log("Nomes únicos:", unique(nomes)); 


const produtos = [
  { nome: 'Maçã', tipo: 'Fruta' },
  { nome: 'Alface', tipo: 'Verdura' },
  { nome: 'Banana', tipo: 'Fruta' }
];
console.log("Produtos agrupados:", groupBy(produtos, 'tipo'));


const carrinho = [
  { item: 'Caderno', preco: 20 },
  { item: 'Lápis', preco: 5 },
  { item: 'Borracha', preco: 3 }
];
console.log("Total do carrinho: R$", sumBy(carrinho, 'preco')); 

