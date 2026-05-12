import { useState } from 'react'
import './Consultar.css'

function Consultar({ produtos, movimentacoes }) {
  const [busca, setBusca] = useState('')
  const [produtoDetalhes, setProdutoDetalhes] = useState(null)

  const resultados = busca.trim()
    ? produtos.filter(
        (p) =>
          p.id === Number(busca) ||
          p.nome.toLowerCase().includes(busca.toLowerCase()) ||
          p.idPacote.toLowerCase().includes(busca.toLowerCase())
      )
    : []

  function verDetalhes(produto) {
    setProdutoDetalhes(produto)
  }

  function fecharDetalhes() {
    setProdutoDetalhes(null)
  }

  // Produtos semelhantes: mesma categoria, excluindo o próprio
  function produtosSemelhantes(produto) {
    return produtos
      .filter(
        (p) =>
          p.categoria === produto.categoria &&
          !(p.id === produto.id && p.unidade === produto.unidade)
      )
      .slice(0, 3)
  }

  // Histórico do produto na unidade (nome pode repetir em outra filial)
  function historicoProduto(produto) {
    return movimentacoes.filter((m) => {
      if (m.produto !== produto.nome) return false
      if (m.tipo === 'transferencia') {
        return m.unidade === produto.unidade || m.unidadeDestino === produto.unidade
      }
      return m.unidade === produto.unidade
    })
  }

  function getStatusBadge(produto) {
    if (produto.quantidade === 0) return <span className="badge badge-red">Sem estoque</span>
    if (produto.quantidade <= produto.minimo) return <span className="badge badge-yellow">Estoque baixo</span>
    return <span className="badge badge-green">Normal</span>
  }

  function getTipoBadge(tipo) {
    if (tipo === 'entrada') return <span className="badge badge-green">Entrada</span>
    if (tipo === 'saida') return <span className="badge badge-red">Saída</span>
    if (tipo === 'perda') return <span className="badge badge-red">Perda</span>
    return <span className="badge badge-blue">Transf.</span>
  }

  return (
    <div>
      <h1 className="page-title">Consultar</h1>
      <p className="page-subtitle">Busque produtos por nome, ID ou código do pacote</p>

      <div className="card consultar-search-box">
        <input
          type="text"
          placeholder="Digite o nome, ID numérico ou código do pacote (ex: PKG-001)..."
          value={busca}
          onChange={(e) => { setBusca(e.target.value); setProdutoDetalhes(null) }}
          className="consultar-input"
          autoFocus
        />
        {busca && (
          <span className="consultar-count">
            {resultados.length} resultado(s)
          </span>
        )}
      </div>

      {busca && resultados.length === 0 && (
        <div className="card consultar-vazio">
          Nenhum produto encontrado para "<strong>{busca}</strong>".
        </div>
      )}

      {resultados.length > 0 && !produtoDetalhes && (
        <div className="card consultar-tabela-card">
          <table className="tabela">
            <thead>
              <tr>
                <th>ID</th>
                <th>Pacote</th>
                <th>Produto</th>
                <th>Categoria</th>
                <th>Unidade</th>
                <th>Qtd.</th>
                <th>Validade</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {resultados.map((p) => (
                <tr key={`${p.id}-${p.unidade}`}>
                  <td className="tabela-id">{p.id}</td>
                  <td><code className="codigo-pacote">{p.idPacote}</code></td>
                  <td className="tabela-nome">{p.nome}</td>
                  <td>{p.categoria}</td>
                  <td>{p.unidade}</td>
                  <td><strong className={p.quantidade <= p.minimo ? 'qtd-baixa' : ''}>{p.quantidade}</strong></td>
                  <td style={{ fontSize: '12px' }}>{p.dataValidade || '—'}</td>
                  <td>{getStatusBadge(p)}</td>
                  <td>
                    <button className="btn btn-secondary btn-sm" onClick={() => verDetalhes(p)}>
                      Detalhes
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {produtoDetalhes && (
        <div className="detalhe-wrapper">
          <button className="btn btn-secondary btn-sm detalhe-voltar" onClick={fecharDetalhes}>
            ← Voltar aos resultados
          </button>

          <div className="detalhe-grid">
            <div className="card detalhe-info">
              <h2 className="detalhe-titulo">{produtoDetalhes.nome}</h2>
              <div className="detalhe-campos">
                <div className="detalhe-campo">
                  <span className="detalhe-label">ID</span>
                  <span>{produtoDetalhes.id}</span>
                </div>
                <div className="detalhe-campo">
                  <span className="detalhe-label">Pacote</span>
                  <span>{produtoDetalhes.nomePacote}</span>
                </div>
                <div className="detalhe-campo">
                  <span className="detalhe-label">Cód. Pacote</span>
                  <code className="codigo-pacote">{produtoDetalhes.idPacote}</code>
                </div>
                <div className="detalhe-campo">
                  <span className="detalhe-label">Categoria</span>
                  <span>{produtoDetalhes.categoria}</span>
                </div>
                <div className="detalhe-campo">
                  <span className="detalhe-label">Unidade</span>
                  <span>{produtoDetalhes.unidade}</span>
                </div>
                <div className="detalhe-campo">
                  <span className="detalhe-label">Quantidade</span>
                  <strong className={produtoDetalhes.quantidade <= produtoDetalhes.minimo ? 'qtd-baixa' : ''}>
                    {produtoDetalhes.quantidade}
                  </strong>
                </div>
                <div className="detalhe-campo">
                  <span className="detalhe-label">Mínimo</span>
                  <span>{produtoDetalhes.minimo}</span>
                </div>
                <div className="detalhe-campo">
                  <span className="detalhe-label">Tipo de armazenamento</span>
                  <span className={`badge ${produtoDetalhes.ambiente === 'quente' ? 'badge-yellow' : 'badge-blue'}`}>
                    {produtoDetalhes.ambiente}
                  </span>
                </div>
                <div className="detalhe-campo">
                  <span className="detalhe-label">Validade</span>
                  <span>{produtoDetalhes.dataValidade || 'Não informada'}</span>
                </div>
                <div className="detalhe-campo">
                  <span className="detalhe-label">Localização</span>
                  <span>{produtoDetalhes.localizacao || '—'}</span>
                </div>
                <div className="detalhe-campo">
                  <span className="detalhe-label">Frágil</span>
                  <span className={`badge ${produtoDetalhes.fragil ? 'badge-red' : 'badge-green'}`}>
                    {produtoDetalhes.fragil ? 'Sim' : 'Não'}
                  </span>
                </div>
                <div className="detalhe-campo">
                  <span className="detalhe-label">Status</span>
                  {getStatusBadge(produtoDetalhes)}
                </div>
              </div>
            </div>

            <div className="detalhe-direita">
              {produtosSemelhantes(produtoDetalhes).length > 0 && (
                <div className="card detalhe-semelhantes">
                  <h3>Produtos semelhantes</h3>
                  <ul>
                    {produtosSemelhantes(produtoDetalhes).map((p) => (
                      <li key={`${p.id}-${p.unidade}`}>
                        <button className="semelhante-btn" onClick={() => verDetalhes(p)}>
                          <span className="tabela-nome">{p.nome}</span>
                          <span>{p.unidade} — {p.quantidade} un.</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="card detalhe-historico">
                <h3>Histórico de movimentações</h3>
                {historicoProduto(produtoDetalhes).length === 0 ? (
                  <p className="detalhe-vazio">Sem movimentações registradas.</p>
                ) : (
                  <table className="tabela tabela-sm">
                    <thead>
                      <tr>
                        <th>Nota</th>
                        <th>Tipo</th>
                        <th>Qtd.</th>
                        <th>Usuário</th>
                        <th>Data</th>
                      </tr>
                    </thead>
                    <tbody>
                      {historicoProduto(produtoDetalhes).map((m) => (
                        <tr key={m.id}>
                          <td><code>{m.id}</code></td>
                          <td>{getTipoBadge(m.tipo)}</td>
                          <td>{m.quantidade}</td>
                          <td>{m.usuario}</td>
                          <td>{m.data} {m.hora}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Consultar
