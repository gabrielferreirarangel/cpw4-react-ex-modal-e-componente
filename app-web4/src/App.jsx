import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaMoon, FaSun, FaPlus, FaEye, FaTrash } from "react-icons/fa";
import "./style.scss";
import "./componentes.scss";
import Modal from "./components/Modal";

function App() {
  const navigate = useNavigate(); 
  const [temaEscuro, setTemaEscuro] = useState(false);
  const [tarefas, setTarefas] = useState([
    "Estudar React",
    "Fazer exercícios",
    "Entregar atividade",
  ]);
  const [novaTarefa, setNovaTarefa] = useState("");
  const [modalAberto, setModalAberto] = useState(false);
  const [tarefaSelecionada, setTarefaSelecionada] = useState("");
  const [indexSelecionado, setIndexSelecionado] = useState(null);
  const [tempo, setTempo] = useState(0);
  const [index, setIndex] = useState(0);

  const imagens = [
    "./src/assets/maluco pedao doido.jpeg",
    "./src/assets/finjindo caindo de um predio.jpg",
    "./src/assets/medo.jpeg"
  ];

  useEffect(() => {
    const interval = setInterval(() => setTempo(prev => prev + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setIndex(prev => (prev + 1) % imagens.length);
    }, 3000);
    return () => clearInterval(slideInterval);
  }, [imagens.length]);

  function adicionarTarefa() {
    if (!novaTarefa.trim()) return;
    setTarefas([...tarefas, novaTarefa]);
    setNovaTarefa("");
  }

  function removerTarefa(index) {
    setTarefas(tarefas.filter((_, i) => i !== index));
  }

  function visualizarTarefa(tarefa, index) {
    setTarefaSelecionada(tarefa);
    setIndexSelecionado(index);
    setModalAberto(true);
  }

  function salvarEdicao(novoTexto) {
    const novasTarefas = [...tarefas];
    novasTarefas[indexSelecionado] = novoTexto;
    setTarefas(novasTarefas);
    setTarefaSelecionada(novoTexto);
  }

  function truncar(texto, limite) {
    return texto.length > limite ? texto.slice(0, limite) + "..." : texto;
  }

  return (
    <div className={`app ${temaEscuro ? "escuro" : "claro"}`}>
      <div className="container">
        <h1 className="titulo">Done</h1>

        <div
          className={`toggle ${temaEscuro ? "ativo" : ""}`}
          onClick={() => setTemaEscuro(!temaEscuro)}
        >
          <div className="icone">{temaEscuro ? <FaMoon color="#fff" size={14}/> : <FaSun color="#f97316" size={14}/>}</div>
          <div className="bolinha"></div>
        </div>


        <div className="carrossel grande">
          <button onClick={() => setIndex((prev) => (prev - 1 + imagens.length) % imagens.length)}>◀</button>
          <img src={imagens[index]} alt={`Slide ${index + 1}`} />
          <button onClick={() => setIndex((prev) => (prev + 1) % imagens.length)}>▶</button>
        </div>

        <div className="timer">
          <p>Tempo: {tempo}s</p>
        </div>

        <h2>Lista de tarefas</h2>

        <div className="area-input">
          <input
            className="input-tarefa"
            value={novaTarefa}
            onChange={(e) => setNovaTarefa(e.target.value)}
            placeholder="Adicione uma tarefa"
          />
          <button className="botao botao-adicionar flex-btn" onClick={adicionarTarefa}>
            <FaPlus /> Adicionar
          </button>
        </div>

        {tarefas.map((tarefa, indexMap) => (
          <div className="card" key={indexMap}>
            <span>{truncar(tarefa, 60)}</span>

            <div className="acoes">
              <button
                className="botao botao-visualizar flex-btn"
                onClick={() => visualizarTarefa(tarefa, indexMap)}
              >
                <FaEye /> Visualizar
              </button>

              <button
                className="botao botao-remover flex-btn"
                onClick={() => removerTarefa(indexMap)}
              >
                <FaTrash /> Remover
              </button>
            </div>
          </div>
        ))}

        <Modal
          aberto={modalAberto}
          tarefa={tarefaSelecionada}
          fechar={() => setModalAberto(false)}
          salvar={salvarEdicao}
        />
      </div>
    </div>
  );
}

export default App;