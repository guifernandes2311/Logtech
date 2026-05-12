/** Chave única por linha de estoque (mesmo ID pode existir em outra unidade). */
export function chaveProdutoLinha(p) {
  return `${p.id}|${p.unidade}`
}

export function buscarProdutoPorChave(produtos, chave) {
  const idx = chave.indexOf('|')
  if (idx === -1) return null
  const id = Number(chave.slice(0, idx))
  const unidade = chave.slice(idx + 1)
  return produtos.find((p) => p.id === id && p.unidade === unidade) || null
}
