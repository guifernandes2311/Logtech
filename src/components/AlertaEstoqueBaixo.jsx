import './AlertaEstoqueBaixo.css'

function AlertaEstoqueBaixo({ produtos }) {
  const criticos = produtos.filter((p) => p.quantidade <= p.minimo)

  if (criticos.length === 0) return null

  return (
    <div className="alerta-wrapper">
      <div className="alerta-header">
        <span className="alerta-icone">⚠</span>
        <span className="alerta-titulo">
          Aviso de reposição: {criticos.length} produto{criticos.length > 1 ? 's' : ''} com estoque no mínimo ou abaixo
        </span>
      </div>
      <p className="alerta-sub">Planeje a reposição para evitar ruptura.</p>
      <ul className="alerta-lista">
        {criticos.map((p) => (
          <li key={`${p.id}-${p.unidade}`} className="alerta-item">
            <span className="alerta-nome">{p.nome}</span>
            <span className="alerta-qtd">
              {p.quantidade} / mín. {p.minimo} — {p.unidade}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AlertaEstoqueBaixo
