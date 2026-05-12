/** Gera próximo ID de nota fiscal (NF-0001) a partir das movimentações existentes. */
export function gerarIdNF(movimentacoes) {
  let max = 0
  for (const m of movimentacoes) {
    if (!m.id || typeof m.id !== 'string') continue
    const match = /^NF-(\d+)$/i.exec(m.id)
    if (match) max = Math.max(max, Number(match[1]))
  }
  return `NF-${String(max + 1).padStart(4, '0')}`
}

export function gerarIdSolicitacao(solicitacoes) {
  let max = 0
  for (const s of solicitacoes) {
    const match = /^SOL-(\d+)$/i.exec(s.id)
    if (match) max = Math.max(max, Number(match[1]))
  }
  return `SOL-${String(max + 1).padStart(4, '0')}`
}
