import { useState } from 'react'
import { gerarIdNF } from '../utils/ids'
import { chaveProdutoLinha, buscarProdutoPorChave } from '../utils/produtoChave'
import './FormPage.css'

function Retirada({
  produtos,
  onAtualizar,
  movimentacoes,
  onRegistrarMovimentacao,
  onRegistrarHistorico,
  usuario,
}) {
  const [chave, setChave] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [observacao, setObservacao] = useState('')
  const [mensagem, setMensagem] = useState(null)

  const produtoSelecionado = chave ? buscarProdutoPorChave(produtos, chave) : null

  function handleSubmit(e) {
    e.preventDefault()
    const qtd = Number(quantidade)

    if (!produtoSelecionado) { setMensagem({ tipo: 'erro', texto: 'Selecione um produto.' }); return }
    if (!qtd || qtd <= 0) { setMensagem({ tipo: 'erro', texto: 'Informe uma quantidade válida.' }); return }
    if (qtd > produtoSelecionado.quantidade) {
      setMensagem({ tipo: 'erro', texto: `Estoque insuficiente. Disponível: ${produtoSelecionado.quantidade} unidades.` })
      return
    }

    const produtosAtualizados = produtos.map((p) =>
      p.id === produtoSelecionado.id && p.unidade === produtoSelecionado.unidade
        ? { ...p, quantidade: p.quantidade - qtd }
        : p
    )

    const agora = new Date()
    const movimentacao = {
      id: gerarIdNF(movimentacoes),
      tipo: 'saida',
      produto: produtoSelecionado.nome,
      quantidade: qtd,
      unidade: produtoSelecionado.unidade,
      unidadeDestino: null,
      usuario: usuario.nome,
      data: agora.toLocaleDateString('pt-BR'),
      hora: agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      observacao: observacao.trim(),
    }

    onAtualizar(produtosAtualizados)
    onRegistrarMovimentacao(movimentacao)
    onRegistrarHistorico({
      tipo: 'estoque',
      modulo: 'Retirada',
      descricao: `Saída de ${qtd} un. de "${produtoSelecionado.nome}" (${produtoSelecionado.unidade}) — ${movimentacao.id}`,
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: `${qtd} unidade(s) de "${produtoSelecionado.nome}" retirada(s). Nota ${movimentacao.id} gerada.` })
    setChave('')
    setQuantidade('')
    setObservacao('')
  }

  return (
    <div>
      <h1 className="page-title">Retirada de Itens</h1>
      <p className="page-subtitle">Registre a saída com quantidade, data e responsável (nota fiscal automática)</p>

      <div className="card form-card">
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>Produto e unidade</label>
            <select value={chave} onChange={(e) => { setChave(e.target.value); setMensagem(null) }}>
              <option value="">Selecione um produto...</option>
              {produtos.map((p) => (
                <option key={chaveProdutoLinha(p)} value={chaveProdutoLinha(p)}>
                  {p.nome} — {p.unidade} ({p.quantidade} em estoque)
                </option>
              ))}
            </select>
          </div>

          {produtoSelecionado && (
            <div className="form-info">
              <span>Estoque atual: <strong>{produtoSelecionado.quantidade}</strong></span>
              <span>Mínimo: <strong>{produtoSelecionado.minimo}</strong></span>
              <span>Unidade: <strong>{produtoSelecionado.unidade}</strong></span>
              <span>Pacote: <strong>{produtoSelecionado.nomePacote}</strong></span>
            </div>
          )}

          <div className="form-group">
            <label>Quantidade a retirar</label>
            <input
              type="number"
              min="1"
              placeholder="Ex: 5"
              value={quantidade}
              onChange={(e) => { setQuantidade(e.target.value); setMensagem(null) }}
            />
          </div>

          <div className="form-group">
            <label>Observação <span className="label-opcional">(opcional)</span></label>
            <input
              type="text"
              placeholder="Ex: Retirada para instalação no setor X"
              value={observacao}
              onChange={(e) => setObservacao(e.target.value)}
            />
          </div>

          {mensagem && (
            <div className={`form-mensagem form-mensagem--${mensagem.tipo}`}>{mensagem.texto}</div>
          )}

          <button type="submit" className="btn btn-danger">Confirmar Retirada</button>
        </form>
      </div>
    </div>
  )
}

export default Retirada
