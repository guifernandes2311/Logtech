import { useState } from 'react'
import './NotaFiscal.css'

function NotaFiscal({ movimentacoes }) {
  const [filtroTipo, setFiltroTipo] = useState('todos')
  const [busca, setBusca] = useState('')
  const [notaAberta, setNotaAberta] = useState(null)

  const filtradas = movimentacoes
    .filter((m) => {
      const tipoOk = filtroTipo === 'todos' || m.tipo === filtroTipo
      const buscaOk = m.produto.toLowerCase().includes(busca.toLowerCase()) ||
                      m.id.toLowerCase().includes(busca.toLowerCase()) ||
                      m.usuario.toLowerCase().includes(busca.toLowerCase())
      return tipoOk && buscaOk
    })
    .slice()
    .reverse()

  function getTipoBadge(tipo) {
    if (tipo === 'entrada') return <span className="badge badge-green">Entrada</span>
    if (tipo === 'saida') return <span className="badge badge-red">Saída</span>
    if (tipo === 'perda') return <span className="badge badge-red">Perda / dano</span>
    return <span className="badge badge-blue">Transferência</span>
  }

  return (
    <div>
      <h1 className="page-title">Nota Fiscal</h1>
      <p className="page-subtitle">Notas armazenadas para consulta — entradas, saídas, transferências e perdas</p>

      <div className="card nf-filtros">
        <input
          type="text"
          placeholder="Buscar por nota, produto ou usuário..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="nf-busca"
        />
        <div className="nf-tipo-filtros">
          {['todos', 'entrada', 'saida', 'transferencia', 'perda'].map((t) => (
            <button
              key={t}
              type="button"
              className={`filtro-btn ${filtroTipo === t ? 'ativo' : ''}`}
              onClick={() => setFiltroTipo(t)}
            >
              {t === 'todos' ? 'Todos' : t === 'saida' ? 'Saída' : t === 'transferencia' ? 'Transf.' : t === 'perda' ? 'Perda' : 'Entrada'}
            </button>
          ))}
        </div>
      </div>

      <div className="card nf-tabela-card">
        <table className="tabela">
          <thead>
            <tr>
              <th>Nota</th>
              <th>Tipo</th>
              <th>Produto</th>
              <th>Qtd.</th>
              <th>Unidade</th>
              <th>Destino</th>
              <th>Responsável</th>
              <th>Data / Hora</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtradas.length === 0 ? (
              <tr>
                <td colSpan="9" className="tabela-vazia">Nenhuma nota encontrada.</td>
              </tr>
            ) : (
              filtradas.map((m) => (
                <tr key={m.id}>
                  <td><code className="codigo-nf">{m.id}</code></td>
                  <td>{getTipoBadge(m.tipo)}</td>
                  <td className="tabela-nome">{m.produto}</td>
                  <td>{m.quantidade}</td>
                  <td>{m.unidade}</td>
                  <td>{m.unidadeDestino || '—'}</td>
                  <td>{m.usuario}</td>
                  <td>{m.data} {m.hora}</td>
                  <td>
                    <button className="btn btn-secondary btn-sm" onClick={() => setNotaAberta(m)}>
                      Ver
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="estoque-total">{filtradas.length} nota(s) exibida(s)</p>

      {notaAberta && (
        <div className="nf-modal-overlay" onClick={() => setNotaAberta(null)}>
          <div className="nf-modal" onClick={(e) => e.stopPropagation()}>
            <div className="nf-modal-header">
              <div>
                <h2>Nota Fiscal <code>{notaAberta.id}</code></h2>
                <p>{notaAberta.data} às {notaAberta.hora}</p>
              </div>
              <button className="nf-modal-fechar" onClick={() => setNotaAberta(null)}>✕</button>
            </div>

            <div className="nf-modal-body">
              <div className="nf-modal-linha">
                <span>Tipo de movimentação</span>
                <span>{getTipoBadge(notaAberta.tipo)}</span>
              </div>
              <div className="nf-modal-linha">
                <span>Produto</span>
                <strong>{notaAberta.produto}</strong>
              </div>
              <div className="nf-modal-linha">
                <span>Quantidade</span>
                <strong>{notaAberta.quantidade} unidade(s)</strong>
              </div>
              <div className="nf-modal-linha">
                <span>Unidade de origem</span>
                <span>{notaAberta.unidade}</span>
              </div>
              {notaAberta.unidadeDestino && (
                <div className="nf-modal-linha">
                  <span>Unidade de destino</span>
                  <span>{notaAberta.unidadeDestino}</span>
                </div>
              )}
              <div className="nf-modal-linha">
                <span>Responsável</span>
                <span>{notaAberta.usuario}</span>
              </div>
              {notaAberta.observacao && (
                <div className="nf-modal-linha">
                  <span>Observação</span>
                  <span>{notaAberta.observacao}</span>
                </div>
              )}
            </div>

            <div className="nf-modal-footer">
              <p>LogTech — Sistema de Controle de Estoque</p>
              <button className="btn btn-secondary" onClick={() => setNotaAberta(null)}>Fechar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default NotaFiscal
