import MetricCard from '../components/MetricCard'
import AlertaEstoqueBaixo from '../components/AlertaEstoqueBaixo'
import AlertaValidade from '../components/AlertaValidade'
import './Dashboard.css'

function diasAteValidade(iso) {
  if (!iso) return null
  const fim = new Date(iso + 'T12:00:00')
  if (Number.isNaN(fim.getTime())) return null
  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)
  fim.setHours(0, 0, 0, 0)
  return Math.ceil((fim - hoje) / (1000 * 60 * 60 * 24))
}

function Dashboard({ produtos }) {
  const totalProdutos = produtos.length
  const totalItens = produtos.reduce((soma, p) => soma + p.quantidade, 0)
  const estoqueBaixo = produtos.filter((p) => p.quantidade <= p.minimo).length
  const semEstoque = produtos.filter((p) => p.quantidade === 0).length
  const validadeCritica = produtos.filter((p) => {
    if (!p.dataValidade || p.quantidade <= 0) return false
    const d = diasAteValidade(p.dataValidade)
    return d !== null && d <= 30
  }).length

  const recentes = [...produtos]
    .sort((a, b) => a.quantidade - b.quantidade)
    .slice(0, 5)

  function getStatusBadge(produto) {
    if (produto.quantidade === 0) return <span className="badge badge-red">Sem estoque</span>
    if (produto.quantidade <= produto.minimo) return <span className="badge badge-yellow">Estoque baixo</span>
    return <span className="badge badge-green">Normal</span>
  }

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Visão geral do estoque em todas as unidades</p>

      <AlertaEstoqueBaixo produtos={produtos} />
      <AlertaValidade produtos={produtos} />

      <div className="dashboard-grid">
        <MetricCard
          titulo="Total de Produtos"
          valor={totalProdutos}
          descricao="Tipos de itens cadastrados"
          cor="blue"
        />
        <MetricCard
          titulo="Total em Estoque"
          valor={totalItens}
          descricao="Unidades disponíveis"
          cor="green"
        />
        <MetricCard
          titulo="Estoque Baixo"
          valor={estoqueBaixo}
          descricao="Abaixo do mínimo definido"
          cor="yellow"
        />
        <MetricCard
          titulo="Sem Estoque"
          valor={semEstoque}
          descricao="Produtos esgotados"
          cor="red"
        />
        <MetricCard
          titulo="Validade (30 dias)"
          valor={validadeCritica}
          descricao="Itens vencendo ou vencidos"
          cor="yellow"
        />
      </div>

      <div className="card dashboard-tabela-card">
        <div className="dashboard-tabela-header">
          <h2>Produtos com menor estoque</h2>
          <p>Itens que precisam de atenção</p>
        </div>
        <table className="tabela">
          <thead>
            <tr>
              <th>Produto</th>
              <th>Categoria</th>
              <th>Unidade</th>
              <th>Qtd.</th>
              <th>Mínimo</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recentes.map((p) => (
              <tr key={`${p.id}-${p.unidade}`}>
                <td className="tabela-nome">{p.nome}</td>
                <td>{p.categoria}</td>
                <td>{p.unidade}</td>
                <td>
                  <strong className={p.quantidade <= p.minimo ? 'qtd-baixa' : ''}>{p.quantidade}</strong>
                </td>
                <td>{p.minimo}</td>
                <td>{getStatusBadge(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard
