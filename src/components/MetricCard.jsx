import './MetricCard.css'

function MetricCard({ titulo, valor, descricao, cor }) {
  return (
    <div className={`metric-card metric-card--${cor}`}>
      <p className="metric-titulo">{titulo}</p>
      <p className="metric-valor">{valor}</p>
      <p className="metric-descricao">{descricao}</p>
    </div>
  )
}

export default MetricCard
