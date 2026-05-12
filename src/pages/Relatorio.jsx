import './Relatorio.css'

function Relatorio({ produtos, movimentacoes }) {
  const totalProdutos = produtos.length
  const totalItens = produtos.reduce((s, p) => s + p.quantidade, 0)
  const totalEntradas = movimentacoes.filter((m) => m.tipo === 'entrada').length
  const totalSaidas = movimentacoes.filter((m) => m.tipo === 'saida').length
  const totalTransferencias = movimentacoes.filter((m) => m.tipo === 'transferencia').length
  const estoqueBaixo = produtos.filter((p) => p.quantidade <= p.minimo).length

  const totalPerdas = movimentacoes.filter((m) => m.tipo === 'perda').length
  const totalMovs = movimentacoes.length || 1

  // Movimentação por produto (nome + total de movimentações)
  const movPorProduto = {}
  movimentacoes.forEach((m) => {
    movPorProduto[m.produto] = (movPorProduto[m.produto] || 0) + m.quantidade
  })
  const rankingProdutos = Object.entries(movPorProduto)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  // Movimentações por tipo (para o resumo)
  const movimentacoesOrdenadas = [...movimentacoes].reverse()

  function getTipoBadge(tipo) {
    if (tipo === 'entrada') return <span className="badge badge-green">Entrada</span>
    if (tipo === 'saida') return <span className="badge badge-red">Saída</span>
    if (tipo === 'perda') return <span className="badge badge-red">Perda</span>
    return <span className="badge badge-blue">Transferência</span>
  }

  // Produtos por categoria
  const categorias = {}
  produtos.forEach((p) => {
    if (!categorias[p.categoria]) categorias[p.categoria] = { quantidade: 0, tipos: 0 }
    categorias[p.categoria].quantidade += p.quantidade
    categorias[p.categoria].tipos++
  })

  return (
    <div>
      <h1 className="page-title">Relatório</h1>
      <p className="page-subtitle">Visão geral consolidada do estoque e das movimentações</p>

      <div className="relatorio-grid-4">
        <div className="card relatorio-stat">
          <p className="relatorio-stat-label">Total de produtos</p>
          <p className="relatorio-stat-valor">{totalProdutos}</p>
        </div>
        <div className="card relatorio-stat">
          <p className="relatorio-stat-label">Total em estoque</p>
          <p className="relatorio-stat-valor">{totalItens}</p>
        </div>
        <div className="card relatorio-stat">
          <p className="relatorio-stat-label">Estoque baixo</p>
          <p className="relatorio-stat-valor relatorio-stat-valor--yellow">{estoqueBaixo}</p>
        </div>
        <div className="card relatorio-stat">
          <p className="relatorio-stat-label">Total de notas</p>
          <p className="relatorio-stat-valor">{movimentacoes.length}</p>
        </div>
      </div>

      <div className="relatorio-grid-2">
        <div className="card relatorio-section">
          <h2>Movimentações por tipo</h2>
          <div className="relatorio-mov-tipos">
            <div className="relatorio-mov-tipo">
              <div className="relatorio-mov-barra" style={{ background: 'var(--green)', width: `${(totalEntradas / totalMovs) * 100}%` }} />
              <div className="relatorio-mov-info">
                <span className="badge badge-green">Entradas</span>
                <strong>{totalEntradas}</strong>
              </div>
            </div>
            <div className="relatorio-mov-tipo">
              <div className="relatorio-mov-barra" style={{ background: '#b91c1c', width: `${(totalSaidas / totalMovs) * 100}%` }} />
              <div className="relatorio-mov-info">
                <span className="badge badge-red">Saídas</span>
                <strong>{totalSaidas}</strong>
              </div>
            </div>
            <div className="relatorio-mov-tipo">
              <div className="relatorio-mov-barra" style={{ background: 'var(--blue)', width: `${(totalTransferencias / totalMovs) * 100}%` }} />
              <div className="relatorio-mov-info">
                <span className="badge badge-blue">Transf.</span>
                <strong>{totalTransferencias}</strong>
              </div>
            </div>
            <div className="relatorio-mov-tipo">
              <div className="relatorio-mov-barra" style={{ background: '#9f1239', width: `${(totalPerdas / totalMovs) * 100}%` }} />
              <div className="relatorio-mov-info">
                <span className="badge badge-red">Perdas</span>
                <strong>{totalPerdas}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="card relatorio-section">
          <h2>Produtos mais movimentados</h2>
          {rankingProdutos.length === 0 ? (
            <p className="relatorio-vazio">Sem movimentações registradas.</p>
          ) : (
            <ol className="relatorio-ranking">
              {rankingProdutos.map(([nome, qtd], i) => (
                <li key={nome}>
                  <span className="ranking-pos">{i + 1}</span>
                  <span className="ranking-nome">{nome}</span>
                  <span className="ranking-qtd">{qtd} un.</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      <div className="relatorio-grid-2">
        <div className="card relatorio-section">
          <h2>Estoque por categoria</h2>
          <table className="tabela">
            <thead>
              <tr>
                <th>Categoria</th>
                <th>Tipos</th>
                <th>Qtd. total</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(categorias).map(([cat, dados]) => (
                <tr key={cat}>
                  <td className="tabela-nome">{cat}</td>
                  <td>{dados.tipos}</td>
                  <td><strong>{dados.quantidade}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card relatorio-section">
          <h2>Últimas movimentações</h2>
          {movimentacoesOrdenadas.length === 0 ? (
            <p className="relatorio-vazio">Sem movimentações.</p>
          ) : (
            <table className="tabela">
              <thead>
                <tr>
                  <th>Nota</th>
                  <th>Tipo</th>
                  <th>Produto</th>
                  <th>Data</th>
                </tr>
              </thead>
              <tbody>
                {movimentacoesOrdenadas.slice(0, 6).map((m) => (
                  <tr key={m.id}>
                    <td><code style={{ fontSize: '11px', color: 'var(--blue)' }}>{m.id}</code></td>
                    <td>{getTipoBadge(m.tipo)}</td>
                    <td className="tabela-nome">{m.produto}</td>
                    <td style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{m.data}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

export default Relatorio
