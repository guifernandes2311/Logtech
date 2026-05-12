import './AlertaValidade.css'

const DIAS_ALERTA = 30

function parseData(iso) {
  if (!iso || typeof iso !== 'string') return null
  const d = new Date(iso + 'T12:00:00')
  return Number.isNaN(d.getTime()) ? null : d
}

function diasAte(iso) {
  const fim = parseData(iso)
  if (!fim) return null
  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)
  fim.setHours(0, 0, 0, 0)
  return Math.ceil((fim - hoje) / (1000 * 60 * 60 * 24))
}

function AlertaValidade({ produtos }) {
  const comValidade = produtos.filter((p) => p.dataValidade && p.quantidade > 0)
  const vencidos = comValidade.filter((p) => diasAte(p.dataValidade) < 0)
  const proximos = comValidade.filter((p) => {
    const d = diasAte(p.dataValidade)
    return d !== null && d >= 0 && d <= DIAS_ALERTA
  })

  if (vencidos.length === 0 && proximos.length === 0) return null

  return (
    <div className="alerta-validade-wrapper">
      {vencidos.length > 0 && (
        <div className="alerta-validade-bloco alerta-validade-bloco--critico">
          <div className="alerta-validade-header">
            <span className="alerta-validade-icone">!</span>
            <span className="alerta-validade-titulo">
              {vencidos.length} produto(s) com validade vencida (ainda em estoque)
            </span>
          </div>
          <ul className="alerta-validade-lista">
            {vencidos.map((p) => (
              <li key={`${p.id}-${p.unidade}`}>
                <span className="alerta-validade-nome">{p.nome}</span>
                <span className="alerta-validade-meta">{p.unidade} — {p.quantidade} un. — venceu em {p.dataValidade}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {proximos.length > 0 && (
        <div className="alerta-validade-bloco alerta-validade-bloco--aviso">
          <div className="alerta-validade-header">
            <span className="alerta-validade-icone">⏱</span>
            <span className="alerta-validade-titulo">
              {proximos.length} produto(s) com vencimento em até {DIAS_ALERTA} dias
            </span>
          </div>
          <ul className="alerta-validade-lista">
            {proximos.map((p) => (
              <li key={`${p.id}-${p.unidade}`}>
                <span className="alerta-validade-nome">{p.nome}</span>
                <span className="alerta-validade-meta">
                  {p.unidade} — {p.quantidade} un. — validade {p.dataValidade} ({diasAte(p.dataValidade)} dia(s))
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default AlertaValidade
