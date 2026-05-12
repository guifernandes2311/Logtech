import { useState } from 'react'
import { gerarIdNF, gerarIdSolicitacao } from '../utils/ids'
import { chaveProdutoLinha, buscarProdutoPorChave } from '../utils/produtoChave'
import './Solicitacoes.css'
import './FormPage.css'

function Solicitacoes({
  produtos,
  onAtualizar,
  movimentacoes,
  onRegistrarMovimentacao,
  onRegistrarHistorico,
  usuario,
  solicitacoes,
  setSolicitacoes,
}) {
  const [chave, setChave] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [motivo, setMotivo] = useState('')
  const [mensagem, setMensagem] = useState(null)

  const produto = chave ? buscarProdutoPorChave(produtos, chave) : null
  const podeAprovar = usuario.perfil === 'ADM' || usuario.perfil === 'Funcionário'

  function handleSolicitar(e) {
    e.preventDefault()
    const qtd = Number(quantidade)
    if (!produto) { setMensagem({ tipo: 'erro', texto: 'Selecione o produto.' }); return }
    if (!qtd || qtd <= 0) { setMensagem({ tipo: 'erro', texto: 'Informe a quantidade.' }); return }
    if (qtd > produto.quantidade) {
      setMensagem({ tipo: 'erro', texto: `Solicitação acima do estoque disponível (${produto.quantidade}).` })
      return
    }
    if (!motivo.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o motivo da solicitação.' }); return }

    const agora = new Date()
    const nova = {
      id: gerarIdSolicitacao(solicitacoes),
      produtoChave: chaveProdutoLinha(produto),
      produtoNome: produto.nome,
      unidade: produto.unidade,
      quantidade: qtd,
      motivo: motivo.trim(),
      solicitante: usuario.nome,
      status: 'pendente',
      dataHora: agora.toLocaleString('pt-BR'),
    }
    setSolicitacoes([nova, ...solicitacoes])
    onRegistrarHistorico({
      tipo: 'solicitacao',
      modulo: 'Solicitações',
      descricao: `Solicitação ${nova.id} criada — ${qtd} un. de "${produto.nome}" (${produto.unidade})`,
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: `Solicitação ${nova.id} enviada. Aguarde aprovação.` })
    setChave('')
    setQuantidade('')
    setMotivo('')
  }

  function aprovar(sol) {
    const p = buscarProdutoPorChave(produtos, sol.produtoChave)
    if (!p) { setMensagem({ tipo: 'erro', texto: 'Produto não encontrado no estoque.' }); return }
    if (sol.quantidade > p.quantidade) {
      setMensagem({ tipo: 'erro', texto: 'Estoque insuficiente para aprovar esta solicitação.' })
      return
    }

    const atualizados = produtos.map((x) =>
      x.id === p.id && x.unidade === p.unidade ? { ...x, quantidade: x.quantidade - sol.quantidade } : x
    )

    const agora = new Date()
    const movimentacao = {
      id: gerarIdNF(movimentacoes),
      tipo: 'saida',
      produto: p.nome,
      quantidade: sol.quantidade,
      unidade: p.unidade,
      unidadeDestino: null,
      usuario: usuario.nome,
      data: agora.toLocaleDateString('pt-BR'),
      hora: agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      observacao: `Saída aprovada — solicitação ${sol.id} (${sol.solicitante})`,
    }

    onAtualizar(atualizados)
    onRegistrarMovimentacao(movimentacao)
    setSolicitacoes(solicitacoes.map((s) =>
      s.id === sol.id ? { ...s, status: 'aprovada', aprovador: usuario.nome, dataResposta: agora.toLocaleString('pt-BR') } : s
    ))
    onRegistrarHistorico({
      tipo: 'solicitacao',
      modulo: 'Solicitações',
      descricao: `Solicitação ${sol.id} aprovada por ${usuario.nome} — nota ${movimentacao.id}`,
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: `Solicitação ${sol.id} aprovada e retirada registrada (${movimentacao.id}).` })
  }

  function recusar(sol) {
    const motivoRecusa = window.prompt('Motivo da recusa (opcional):') || 'Sem motivo informado'
    setSolicitacoes(solicitacoes.map((s) =>
      s.id === sol.id ? { ...s, status: 'recusada', aprovador: usuario.nome, motivoRecusa, dataResposta: new Date().toLocaleString('pt-BR') } : s
    ))
    onRegistrarHistorico({
      tipo: 'solicitacao',
      modulo: 'Solicitações',
      descricao: `Solicitação ${sol.id} recusada por ${usuario.nome}`,
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: `Solicitação ${sol.id} recusada.` })
  }

  return (
    <div>
      <h1 className="page-title">Solicitação de materiais</h1>
      <p className="page-subtitle">Usuários enviam pedidos; ADM e funcionário aprovam antes da retirada</p>

      <div className="card form-card solicitacoes-form">
        <h3 className="form-titulo">Nova solicitação</h3>
        <form onSubmit={handleSolicitar} className="form">
          <div className="form-group">
            <label>Produto</label>
            <select value={chave} onChange={(e) => { setChave(e.target.value); setMensagem(null) }}>
              <option value="">Selecione...</option>
              {produtos.filter((p) => p.quantidade > 0).map((p) => (
                <option key={chaveProdutoLinha(p)} value={chaveProdutoLinha(p)}>
                  {p.nome} — {p.unidade} ({p.quantidade} disponíveis)
                </option>
              ))}
            </select>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Quantidade</label>
              <input type="number" min="1" value={quantidade} onChange={(e) => { setQuantidade(e.target.value); setMensagem(null) }} />
            </div>
            <div className="form-group">
              <label>Motivo / justificativa</label>
              <input type="text" value={motivo} onChange={(e) => { setMotivo(e.target.value); setMensagem(null) }} placeholder="Uso no setor..." />
            </div>
          </div>
          {mensagem && <div className={`form-mensagem form-mensagem--${mensagem.tipo}`}>{mensagem.texto}</div>}
          <button type="submit" className="btn btn-primary">Enviar solicitação</button>
        </form>
      </div>

      <div className="card solicitacoes-lista-card">
        <h2 className="solicitacoes-lista-titulo">Fila de solicitações</h2>
        <table className="tabela">
          <thead>
            <tr>
              <th>ID</th>
              <th>Produto</th>
              <th>Unidade</th>
              <th>Qtd.</th>
              <th>Solicitante</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {solicitacoes.length === 0 ? (
              <tr><td colSpan="7" className="tabela-vazia">Nenhuma solicitação ainda.</td></tr>
            ) : (
              solicitacoes.map((s) => (
                <tr key={s.id}>
                  <td><code style={{ fontSize: '12px' }}>{s.id}</code></td>
                  <td className="tabela-nome">{s.produtoNome}</td>
                  <td>{s.unidade}</td>
                  <td>{s.quantidade}</td>
                  <td>{s.solicitante}</td>
                  <td>
                    {s.status === 'pendente' && <span className="badge badge-yellow">Pendente</span>}
                    {s.status === 'aprovada' && <span className="badge badge-green">Aprovada</span>}
                    {s.status === 'recusada' && <span className="badge badge-red">Recusada</span>}
                  </td>
                  <td>
                    {s.status === 'pendente' && podeAprovar && (
                      <div className="solicitacoes-acoes">
                        <button type="button" className="btn btn-success btn-sm" onClick={() => aprovar(s)}>Aprovar</button>
                        <button type="button" className="btn btn-secondary btn-sm" onClick={() => recusar(s)}>Recusar</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Solicitacoes
