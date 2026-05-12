import { useState } from 'react'
import './Estoque.css'

function Estoque({ produtos }) {
  const [busca, setBusca] = useState('')
  const [filtroUnidade, setFiltroUnidade] = useState('Todas')

  const unidades = ['Todas', ...new Set(produtos.map((p) => p.unidade))]

  const produtosFiltrados = produtos.filter((p) => {
    const b = busca.trim().toLowerCase()
    const buscaOk =
      !b ||
      p.nome.toLowerCase().includes(b) ||
      p.categoria.toLowerCase().includes(b) ||
      String(p.id) === b ||
      (p.idPacote && p.idPacote.toLowerCase().includes(b))
    const unidadeOk = filtroUnidade === 'Todas' || p.unidade === filtroUnidade
    return buscaOk && unidadeOk
  })

  function getStatusBadge(produto) {
    if (produto.quantidade === 0) return <span className="badge badge-red">Sem estoque</span>
    if (produto.quantidade <= produto.minimo) {
      return <span className="badge badge-yellow">Reposição</span>
    }
    return <span className="badge badge-green">Normal</span>
  }

  return (
    <div>
      <h1 className="page-title">Estoque</h1>
      <p className="page-subtitle">Controle com quantidade mínima, validade e localização física</p>

      <div className="estoque-filtros card">
        <input
          type="text"
          placeholder="Buscar por nome, categoria, ID ou pacote..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="estoque-busca"
        />
        <div className="estoque-filtro-unidade">
          {unidades.map((u) => (
            <button
              key={u}
              type="button"
              className={`filtro-btn ${filtroUnidade === u ? 'ativo' : ''}`}
              onClick={() => setFiltroUnidade(u)}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      <div className="card estoque-tabela-card">
        <table className="tabela">
          <thead>
            <tr>
              <th>#</th>
              <th>Produto</th>
              <th>Categoria</th>
              <th>Unidade</th>
              <th>Local</th>
              <th>Qtd.</th>
              <th>Mín.</th>
              <th>Validade</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {produtosFiltrados.length === 0 ? (
              <tr>
                <td colSpan="9" className="tabela-vazia">Nenhum produto encontrado.</td>
              </tr>
            ) : (
              produtosFiltrados.map((p) => (
                <tr key={`${p.id}-${p.unidade}`}>
                  <td className="tabela-id">{p.id}</td>
                  <td className="tabela-nome">{p.nome}</td>
                  <td>{p.categoria}</td>
                  <td>{p.unidade}</td>
                  <td style={{ fontSize: '12.5px' }}>{p.localizacao || '—'}</td>
                  <td>
                    <strong className={p.quantidade <= p.minimo ? 'qtd-baixa' : ''}>
                      {p.quantidade}
                    </strong>
                  </td>
                  <td>{p.minimo}</td>
                  <td style={{ fontSize: '12.5px' }}>{p.dataValidade || '—'}</td>
                  <td>{getStatusBadge(p)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="estoque-total">
        Exibindo {produtosFiltrados.length} de {produtos.length} linhas de estoque
      </p>
    </div>
  )
}

export default Estoque
