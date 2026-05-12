import { useState } from 'react'
import { gerarIdNF } from '../utils/ids'
import { chaveProdutoLinha, buscarProdutoPorChave } from '../utils/produtoChave'
import './FormPage.css'

const MOTIVOS = [
  { value: 'perdido', label: 'Perdido' },
  { value: 'vencido', label: 'Vencido' },
  { value: 'danificado', label: 'Danificado' },
]

function PerdasDanos({
  produtos,
  onAtualizar,
  movimentacoes,
  onRegistrarMovimentacao,
  onRegistrarHistorico,
  usuario,
}) {
  const [chave, setChave] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [motivoTipo, setMotivoTipo] = useState('danificado')
  const [motivoDetalhe, setMotivoDetalhe] = useState('')
  const [mensagem, setMensagem] = useState(null)

  const produto = chave ? buscarProdutoPorChave(produtos, chave) : null

  function handleSubmit(e) {
    e.preventDefault()
    const qtd = Number(quantidade)
    if (!produto) { setMensagem({ tipo: 'erro', texto: 'Selecione o produto e a unidade.' }); return }
    if (!qtd || qtd <= 0) { setMensagem({ tipo: 'erro', texto: 'Informe a quantidade afetada.' }); return }
    if (qtd > produto.quantidade) {
      setMensagem({ tipo: 'erro', texto: `Quantidade maior que o estoque (${produto.quantidade}).` })
      return
    }
    if (!motivoDetalhe.trim()) { setMensagem({ tipo: 'erro', texto: 'Descreva o motivo do registro.' }); return }

    const atualizados = produtos.map((p) =>
      p.id === produto.id && p.unidade === produto.unidade
        ? { ...p, quantidade: p.quantidade - qtd }
        : p
    )

    const agora = new Date()
    const labelMotivo = MOTIVOS.find((m) => m.value === motivoTipo)?.label || motivoTipo
    const obs = `Perda/dano (${labelMotivo}): ${motivoDetalhe.trim()}`

    const movimentacao = {
      id: gerarIdNF(movimentacoes),
      tipo: 'perda',
      produto: produto.nome,
      quantidade: qtd,
      unidade: produto.unidade,
      unidadeDestino: null,
      usuario: usuario.nome,
      data: agora.toLocaleDateString('pt-BR'),
      hora: agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      observacao: obs,
    }

    onAtualizar(atualizados)
    onRegistrarMovimentacao(movimentacao)
    onRegistrarHistorico({
      tipo: 'estoque',
      modulo: 'Perdas e danos',
      descricao: `${qtd} un. de "${produto.nome}" (${produto.unidade}) — ${obs}`,
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: 'Registro salvo e nota fiscal gerada.' })
    setChave('')
    setQuantidade('')
    setMotivoDetalhe('')
  }

  return (
    <div>
      <h1 className="page-title">Perdas e danos</h1>
      <p className="page-subtitle">Registre itens perdidos, vencidos ou danificados — gera nota de controle</p>

      <div className="card form-card">
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>Produto e unidade</label>
            <select value={chave} onChange={(e) => { setChave(e.target.value); setMensagem(null) }}>
              <option value="">Selecione...</option>
              {produtos.map((p) => (
                <option key={chaveProdutoLinha(p)} value={chaveProdutoLinha(p)}>
                  {p.nome} — {p.unidade} ({p.quantidade} em estoque)
                </option>
              ))}
            </select>
          </div>

          {produto && (
            <div className="form-info">
              <span>Disponível: <strong>{produto.quantidade}</strong></span>
              <span>Pacote: <strong>{produto.nomePacote}</strong></span>
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label>Quantidade afetada</label>
              <input type="number" min="1" value={quantidade} onChange={(e) => { setQuantidade(e.target.value); setMensagem(null) }} />
            </div>
            <div className="form-group">
              <label>Tipo</label>
              <select value={motivoTipo} onChange={(e) => setMotivoTipo(e.target.value)}>
                {MOTIVOS.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Motivo (detalhe)</label>
            <input
              type="text"
              placeholder="Ex: Queda durante transporte / lote vencido em maio"
              value={motivoDetalhe}
              onChange={(e) => { setMotivoDetalhe(e.target.value); setMensagem(null) }}
            />
          </div>

          {mensagem && <div className={`form-mensagem form-mensagem--${mensagem.tipo}`}>{mensagem.texto}</div>}
          <button type="submit" className="btn btn-danger">Registrar perda / dano</button>
        </form>
      </div>
    </div>
  )
}

export default PerdasDanos
