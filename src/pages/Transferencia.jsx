import { useState } from 'react'
import { unidades } from '../data/produtos'
import { gerarIdNF } from '../utils/ids'
import { chaveProdutoLinha, buscarProdutoPorChave } from '../utils/produtoChave'
import './FormPage.css'

function Transferencia({
  produtos,
  onAtualizar,
  movimentacoes,
  onRegistrarMovimentacao,
  onRegistrarHistorico,
  usuario,
}) {
  const [origem, setOrigem] = useState('')
  const [destino, setDestino] = useState('')
  const [chaveProduto, setChaveProduto] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [observacao, setObservacao] = useState('')
  const [mensagem, setMensagem] = useState(null)

  const produtosDaOrigem = origem ? produtos.filter((p) => p.unidade === origem) : []
  const produtoSelecionado = chaveProduto ? buscarProdutoPorChave(produtos, chaveProduto) : null

  function handleSubmit(e) {
    e.preventDefault()
    const qtd = Number(quantidade)

    if (!produtoSelecionado) { setMensagem({ tipo: 'erro', texto: 'Selecione um produto da unidade de origem.' }); return }
    if (!destino) { setMensagem({ tipo: 'erro', texto: 'Selecione a unidade de destino.' }); return }
    if (origem === destino) { setMensagem({ tipo: 'erro', texto: 'Origem e destino não podem ser iguais.' }); return }
    if (!qtd || qtd <= 0) { setMensagem({ tipo: 'erro', texto: 'Informe uma quantidade válida.' }); return }
    if (qtd > produtoSelecionado.quantidade) {
      setMensagem({ tipo: 'erro', texto: `Estoque insuficiente em ${origem}. Disponível: ${produtoSelecionado.quantidade}.` })
      return
    }

    let produtosAtualizados = produtos.map((p) => {
      if (p.id === produtoSelecionado.id && p.unidade === origem) {
        return { ...p, quantidade: p.quantidade - qtd }
      }
      if (p.nome === produtoSelecionado.nome && p.unidade === destino) {
        return { ...p, quantidade: p.quantidade + qtd }
      }
      return p
    })

    const existeNoDestino = produtosAtualizados.some(
      (p) => p.nome === produtoSelecionado.nome && p.unidade === destino
    )
    if (!existeNoDestino) {
      const novoId = Math.max(...produtosAtualizados.map((p) => p.id)) + 1
      produtosAtualizados.push({ ...produtoSelecionado, id: novoId, quantidade: qtd, unidade: destino })
    }

    const agora = new Date()
    const movimentacao = {
      id: gerarIdNF(movimentacoes),
      tipo: 'transferencia',
      produto: produtoSelecionado.nome,
      quantidade: qtd,
      unidade: origem,
      unidadeDestino: destino,
      usuario: usuario.nome,
      data: agora.toLocaleDateString('pt-BR'),
      hora: agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      observacao: observacao.trim(),
    }

    onAtualizar(produtosAtualizados)
    onRegistrarMovimentacao(movimentacao)
    onRegistrarHistorico({
      tipo: 'estoque',
      modulo: 'Transferência',
      descricao: `${qtd} un. de "${produtoSelecionado.nome}" de ${origem} para ${destino} — ${movimentacao.id}`,
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: `${qtd} unidade(s) transferida(s) de ${origem} para ${destino}. Nota ${movimentacao.id} gerada.` })
    setOrigem(''); setDestino(''); setChaveProduto(''); setQuantidade(''); setObservacao('')
  }

  return (
    <div>
      <h1 className="page-title">Transferência entre Unidades</h1>
      <p className="page-subtitle">Mova produtos entre unidades — estoques atualizados automaticamente</p>

      <div className="card form-card">
        <form onSubmit={handleSubmit} className="form">
          <div className="form-row">
            <div className="form-group">
              <label>Unidade de origem</label>
              <select value={origem} onChange={(e) => { setOrigem(e.target.value); setChaveProduto(''); setMensagem(null) }}>
                <option value="">Selecione...</option>
                {unidades.map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Unidade de destino</label>
              <select value={destino} onChange={(e) => { setDestino(e.target.value); setMensagem(null) }}>
                <option value="">Selecione...</option>
                {unidades.filter((u) => u !== origem).map((u) => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Produto</label>
            <select value={chaveProduto} onChange={(e) => { setChaveProduto(e.target.value); setMensagem(null) }} disabled={!origem}>
              <option value="">{origem ? 'Selecione um produto...' : 'Selecione a origem primeiro'}</option>
              {produtosDaOrigem.map((p) => (
                <option key={chaveProdutoLinha(p)} value={chaveProdutoLinha(p)}>
                  {p.nome} ({p.quantidade} disponíveis)
                </option>
              ))}
            </select>
          </div>

          {produtoSelecionado && (
            <div className="form-info">
              <span>Disponível em {origem}: <strong>{produtoSelecionado.quantidade}</strong></span>
              <span>Pacote: <strong>{produtoSelecionado.nomePacote}</strong></span>
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label>Quantidade</label>
              <input type="number" min="1" placeholder="Ex: 5" value={quantidade}
                onChange={(e) => { setQuantidade(e.target.value); setMensagem(null) }} />
            </div>
            <div className="form-group">
              <label>Observação <span className="label-opcional">(opcional)</span></label>
              <input type="text" placeholder="Motivo da transferência..." value={observacao}
                onChange={(e) => setObservacao(e.target.value)} />
            </div>
          </div>

          {mensagem && <div className={`form-mensagem form-mensagem--${mensagem.tipo}`}>{mensagem.texto}</div>}
          <button type="submit" className="btn btn-primary">Confirmar Transferência</button>
        </form>
      </div>
    </div>
  )
}

export default Transferencia
