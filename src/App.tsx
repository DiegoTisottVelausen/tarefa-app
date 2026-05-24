import { useEffect, useState } from "react";
import "./App.css";
import type { Livro } from "./tipos/livro";
import axios from "axios";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";

const API_URL = "https://crudcrud.com/api/8175b589f9ca4143b6002332b81cbdd4/livros";

function App() {
  const [livros, setLivros] = useState<Livro[]>([]);

  useEffect(() => {
    carregarLivros();
  }, []);

  const carregarLivros = () => {
    axios
      .get<Livro[]>(API_URL)
      .then((resposta) => setLivros(resposta.data))
      .catch((erro) => console.error("Erro ao carregar:", erro));
  };

  const adicionarLivro = (dados: Livro) => {
    axios
      .post<Livro>(API_URL, dados)
      .then((resposta) =>
        setLivros((prev) => [...prev, resposta.data])
      )
      .catch((erro) => console.error("Erro ao adicionar:", erro));
  };

  const removerLivro = (id: string) => {
    axios
      .delete(`${API_URL}/${id}`)
      .then(() => {
        setLivros((prev) =>
          prev.filter((livro) => livro._id !== id)
        );
      })
      .catch((erro) => console.error("Erro ao remover:", erro));
  };

  return (
    <div>
      <BookForm aoEnviar={adicionarLivro} />

      <BookList
        livros={livros}
        aoRemover={removerLivro}
      />
    </div>
  );
}

export default App;
