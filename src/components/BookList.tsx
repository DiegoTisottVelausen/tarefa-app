/*
Objetivo
Desenvolver uma aplicação em React com TypeScript que exiba um catálogo de livros, 
realizando operações de listagem, adição e remoção de livros a partir de uma API real 
utilizando o serviço crudcrud.com. O foco é demonstrar domínio em tipagem de dados, 
manipulação de eventos, integração com APIs e organização de componentes React.

Requisitos
1. Estrutura da Aplicação

A aplicação deve conter ao menos três componentes principais: 
BookList: renderiza os livros cadastrados.
BookForm: formulário para adicionar um novo livro.
BookItem: componente que representa um único livro com suas ações.

2. Tipagem com TypeScript

Criar interfaces ou types para: 
A estrutura de um livro (title, author, status, _id)
Props dos componentes
Estado local e eventos de formulário

3. Funcionalidades obrigatórias

Listar livros armazenados na API crudcrud.com.
Adicionar um novo livro via formulário (título, autor, status: "Lido"/"Não lido").
Remover livro da lista (requisição DELETE).
(Opcional) Atualizar o status do livro ("Lido"/"Não lido").

4. Integração com API

Obter uma URL única da API em https://crudcrud.com (não precisa autenticação).
Realizar as operações com axios ou fetch:
GET: listar livros
POST: adicionar livro
DELETE: remover livro
(Opcional) PUT: atualizar status
*/

import type { Livro } from "../tipos/livro"
import BookItem from "./BookItem";

type Props = {
    livros : Livro[];
    aoRemover: (id: string) => void;
}

const BookList = ({livros, aoRemover}: Props) => {
    if(livros.length === 0)
        return <p>Nenhum livro cadastrado.</p>
    
    return(
        <div>
            {
                livros.map(item => (
                <BookItem key={item._id} 
                livro={item}
                aoRemover={aoRemover}
                />
            ))}
        </div>
    );
};

export default BookList;