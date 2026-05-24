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

import { useState } from "react";
import type { Livro } from "../tipos/livro"
import styles from "./BookForm.module.css"

type Props = {
    aoEnviar : (livro: Livro) => void;
}

export default function BookForm ({aoEnviar} : Props){
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [status, setStatus] = useState(false);
    
    const enviar = (e : React.FormEvent) => {
        e.preventDefault();
        if(!title || !author) return;
        aoEnviar({title, author, status});
        setTitle('');
        setAuthor('');
        setStatus(false);
    }
    return(
        <form className={styles.formulario} onSubmit={enviar}>
            <h2>Cadastrar Livro</h2>
            <input 
                className={styles.input}
                type="text"
                placeholder="Nome do Livro"
                value={title}
                onChange={(e) => setTitle(e.target.value)} 
            />
            <input 
                className={styles.input}
                type="text"
                placeholder="Nome do Autor"
                value={author}
                onChange={(e) => setAuthor(e.target.value)} 
            />
            <select
                value={status ? "true" : "false"}
                onChange={(e) => setStatus(e.target.value ==="true")}
            >
                <option value="false">Não Lido</option>
                <option value="true">Lido</option>
            </select>

            <button type="submit">Cadastrar</button>
        </form>
    )
}