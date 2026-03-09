import { useState, useEffect } from "react";
import { FaEdit, FaCheck, FaTimes } from "react-icons/fa";

function Modal({ aberto, tarefa, fechar, salvar }) {
  const [editando, setEditando] = useState(false);
  const [textoEditado, setTextoEditado] = useState(tarefa);

  useEffect(() => {
    setTextoEditado(tarefa);
    setEditando(false);
  }, [tarefa, aberto]);

  if (!aberto) return null;

  function handleSalvar() {
    if (textoEditado.trim()) {
      salvar(textoEditado);
      setEditando(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={fechar}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>Tarefa completa</h2>

        <div className="modal-conteudo">
          {editando ? (
            <textarea
              className="input-tarefa edit-area"
              value={textoEditado}
              onChange={(e) => setTextoEditado(e.target.value)}
              autoFocus
            />
          ) : (
            <p>{tarefa}</p>
          )}
        </div>

        <div className="acoes">
          {editando ? (
            <>
              <button className="botao botao-adicionar flex-btn" onClick={handleSalvar}>
                <FaCheck /> Salvar
              </button>
              <button className="botao botao-remover flex-btn" onClick={() => setEditando(false)}>
                <FaTimes /> Cancelar
              </button>
            </>
          ) : (
            <>
              <button className="botao botao-visualizar flex-btn" onClick={() => setEditando(true)}>
                <FaEdit /> Editar
              </button>
              <button className="botao botao-remover flex-btn" onClick={fechar}>
                <FaTimes /> Fechar
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Modal;