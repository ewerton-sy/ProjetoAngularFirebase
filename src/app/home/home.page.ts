import { Component } from '@angular/core';
import { AuthenticateService } from '../services/auth.service';
import { CrudService } from '../services/crud.service';
import { Storage, getDownloadURL, ref, uploadBytesResumable } from '@angular/fire/storage';
import { MessageService } from '../services/message.service';
import { Router } from '@angular/router';
import { ILivros } from './acervo.interface';
import { IProdutos } from './produtos.interface';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  livros: ILivros[] = [
  {
    isbn: '123',
    titulo: 'Uma breve história do tempo',
    categoria: [
      { nome: 'científico' },
      { nome: 'romance' },
      { nome: 'terror' }
    ]
  },
  {
    isbn: '124',
    titulo: 'Dom Casmurro',
    categoria: [{ nome: 'romance' }]
  },
  {
    isbn: '125',
    titulo: 'O Hobbit',
    categoria: [{ nome: 'fantasia' }]
  },
  {
    isbn: '126',
    titulo: '1984',
    categoria: [{ nome: 'ficção científica' }]
  },
  {
    isbn: '127',
    titulo: 'O Pequeno Príncipe',
    categoria: [{ nome: 'infantil' }]
  },
  {
    isbn: '128',
    titulo: 'Drácula',
    categoria: [{ nome: 'terror' }]
  },
  {
    isbn: '129',
    titulo: 'A Revolução dos Bichos',
    categoria: [{ nome: 'política' }]
  },
  {
    isbn: '130',
    titulo: 'O Código Da Vinci',
    categoria: [{ nome: 'suspense' }]
  },
  {
    isbn: '131',
    titulo: 'It: A Coisa',
    categoria: [{ nome: 'terror' }]
  },
  {
    isbn: '132',
    titulo: 'Harry Potter e a Pedra Filosofal',
    categoria: [{ nome: 'fantasia' }]
  },
  {
    isbn: '133',
    titulo: 'Senhor dos Anéis: A Sociedade do Anel',
    categoria: [{ nome: 'fantasia' }]
  },
  {
    isbn: '134',
    titulo: 'O Alquimista',
    categoria: [{ nome: 'romance' }]
  },
  {
    isbn: '135',
    titulo: 'A Menina que Roubava Livros',
    categoria: [{ nome: 'drama' }]
  },
  {
    isbn: '136',
    titulo: 'Percy Jackson e o Ladrão de Raios',
    categoria: [{ nome: 'fantasia' }]
  },
  {
    isbn: '137',
    titulo: 'Jogos Vorazes',
    categoria: [{ nome: 'distopia' }]
  },
  {
    isbn: '138',
    titulo: 'Crepúsculo',
    categoria: [{ nome: 'romance' }]
  },
  {
    isbn: '139',
    titulo: 'O Iluminado',
    categoria: [{ nome: 'terror' }]
  },
  {
    isbn: '140',
    titulo: 'Memórias Póstumas de Brás Cubas',
    categoria: [{ nome: 'clássico' }]
  },
  {
    isbn: '141',
    titulo: 'Capitães da Areia',
    categoria: [{ nome: 'drama' }]
  },
  {
    isbn: '142',
    titulo: 'O Cortiço',
    categoria: [{ nome: 'clássico' }]
  },
  {
    isbn: '143',
    titulo: 'Ensaio sobre a Cegueira',
    categoria: [{ nome: 'ficção' }]
  }
];

  produtos: IProdutos[] = [
  {
    nome: 'Chocolate',
    valor: 10.0,
    validade: "12/09/2026"
  },
  {
    nome: 'Biscoito',
    valor: 5.5,
    validade: "10/08/2026"
  },
  {
    nome: 'Refrigerante',
    valor: 8.0,
    validade: "15/07/2026"
  },
  {
    nome: 'Leite',
    valor: 4.5,
    validade: "01/04/2026"
  },
  {
    nome: 'Queijo',
    valor: 12.0,
    validade: "20/05/2026"
  },
  {
    nome: 'Pão',
    valor: 3.0,
    validade: "28/03/2026"
  },
  {
    nome: 'Café',
    valor: 15.0,
    validade: "30/12/2026"
  },
  {
    nome: 'Arroz',
    valor: 25.0,
    validade: "10/01/2027"
  },
  {
    nome: 'Feijão',
    valor: 9.0,
    validade: "18/11/2026"
  },
  {
    nome: 'Macarrão',
    valor: 6.0,
    validade: "22/09/2026"
  },
  {
    nome: 'Manteiga',
    valor: 7.5,
    validade: "14/06/2026"
  },
  {
    nome: 'Iogurte',
    valor: 3.5,
    validade: "05/04/2026"
  },
  {
    nome: 'Suco',
    valor: 4.0,
    validade: "19/08/2026"
  },
  {
    nome: 'Água Mineral',
    valor: 2.5,
    validade: "01/12/2027"
  },
  {
    nome: 'Cereal',
    valor: 11.0,
    validade: "07/10/2026"
  },
  {
    nome: 'Farinha',
    valor: 6.5,
    validade: "11/02/2027"
  },
  {
    nome: 'Açúcar',
    valor: 5.0,
    validade: "09/03/2027"
  },
  {
    nome: 'Sal',
    valor: 2.0,
    validade: "01/01/2028"
  },
  {
    nome: 'Molho de Tomate',
    valor: 4.5,
    validade: "13/07/2026"
  },
  {
    nome: 'Maionese',
    valor: 6.0,
    validade: "21/06/2026"
  },
  {
    nome: 'Ketchup',
    valor: 5.5,
    validade: "25/09/2026"
  }
];

}
