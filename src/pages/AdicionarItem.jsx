import { useState } from 'react'
import { unidades } from '../data/produtos'
import { gerarIdNF } from '../utils/ids'
import { chaveProdutoLinha, buscarProdutoPorChave } from '../utils/produtoChave'
import './FormPage.css'

const CATEGORIAS = ['Rede', 'Energia', 'Hardware', 'Periféricos', 'Armazenamento', 'Outros']

function AdicionarItem({
  produtos,
  onAtualizar,
  movimentacoes,
  onRegistrarMovimentacao,
  onRegistrarHistorico,
  usuario,
}) {
  const [modo, setModo] = useState('repor')
  const [chave, setChave] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [observacao, setObservacao] = useState('')
  const [dataValidadeRepor, setDataValidadeRepor] = useState('')
  const [nome, setNome] = useState('')
  const [categoria, setCategoria] = useState('')
  const [minimo, setMinimo] = useState('')
  const [unidade, setUnidade] = useState('')
  const [ambiente, setAmbiente] = useState('fechado')
  const [fragil, setFragil] = useState(false)
  const [nomePacote, setNomePacote] = useState('')
  const [idPacote, setIdPacote] = useState('')
  const [dataValidade, setDataValidade] = useState('')
  const [localizacao, setLocalizacao] = useState('')
  const [mensagem, setMensagem] = useState(null)

  const produtoRepor = chave ? buscarProdutoPorChave(produtos, chave) : null

  function limparForm() {
    setChave(''); setQuantidade(''); setObservacao(''); setDataValidadeRepor('')
    setNome(''); setCategoria(''); setMinimo(''); setUnidade('')
    setAmbiente('fechado'); setFragil(false); setNomePacote(''); setIdPacote('')
    setDataValidade(''); setLocalizacao('')
  }

  function handleRepor(e) {
    e.preventDefault()
    const qtd = Number(quantidade)
    const produto = produtoRepor

    if (!produto) { setMensagem({ tipo: 'erro', texto: 'Selecione um produto.' }); return }
    if (!qtd || qtd <= 0) { setMensagem({ tipo: 'erro', texto: 'Informe uma quantidade válida.' }); return }

    const atualizados = produtos.map((p) => {
      if (p.id !== produto.id || p.unidade !== produto.unidade) return p
      const atualizado = { ...p, quantidade: p.quantidade + qtd }
      if (dataValidadeRepor) atualizado.dataValidade = dataValidadeRepor
      return atualizado
    })

    const agora = new Date()
    const movimentacao = {
      id: gerarIdNF(movimentacoes),
      tipo: 'entrada',
      produto: produto.nome,
      quantidade: qtd,
      unidade: produto.unidade,
      unidadeDestino: null,
      usuario: usuario.nome,
      data: agora.toLocaleDateString('pt-BR'),
      hora: agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      observacao: observacao.trim() + (dataValidadeRepor ? ` | Validade atualizada: ${dataValidadeRepor}` : ''),
    }

    onAtualizar(atualizados)
    onRegistrarMovimentacao(movimentacao)
    onRegistrarHistorico({
      tipo: 'estoque',
      modulo: 'Entrada / reposição',
      descricao: `Entrada de ${qtd} un. em "${produto.nome}" (${produto.unidade}) — ${movimentacao.id}`,
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: `${qtd} unidade(s) adicionadas a "${produto.nome}". Nota ${movimentacao.id} gerada.` })
    limparForm()
  }

  function handleNovoProduto(e) {
    e.preventDefault()
    const qtd = Number(quantidade)
    const min = Number(minimo)

    if (!nome.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o nome do produto.' }); return }
    if (!categoria) { setMensagem({ tipo: 'erro', texto: 'Selecione uma categoria.' }); return }
    if (!unidade) { setMensagem({ tipo: 'erro', texto: 'Selecione a unidade.' }); return }
    if (!nomePacote.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o nome do pacote.' }); return }
    if (!idPacote.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o ID do pacote.' }); return }
    if (!qtd || qtd < 0) { setMensagem({ tipo: 'erro', texto: 'Informe uma quantidade válida.' }); return }
    if (!min || min <= 0) { setMensagem({ tipo: 'erro', texto: 'Informe o estoque mínimo.' }); return }

    const novoId = Math.max(...produtos.map((p) => p.id), 0) + 1
    const novoProduto = {
      id: novoId,
      nome: nome.trim(),
      categoria,
      quantidade: qtd,
      minimo: min,
      unidade,
      ambiente,
      fragil,
      nomePacote: nomePacote.trim(),
      idPacote: idPacote.trim(),
      dataValidade: dataValidade || '',
      localizacao: localizacao.trim() || '—',
    }

    const agora = new Date()
    const movimentacao = {
      id: gerarIdNF(movimentacoes),
      tipo: 'entrada',
      produto: nome.trim(),
      quantidade: qtd,
      unidade,
      unidadeDestino: null,
      usuario: usuario.nome,
      data: agora.toLocaleDateString('pt-BR'),
      hora: agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      observacao: `Novo produto cadastrado — ${idPacote.trim()}${dataValidade ? ` | Validade: ${dataValidade}` : ''}`,
    }

    onAtualizar([...produtos, novoProduto])
    onRegistrarMovimentacao(movimentacao)
    onRegistrarHistorico({
      tipo: 'cadastro',
      modulo: 'Produto',
      descricao: `Produto "${nome.trim()}" cadastrado (ID ${novoId}, ${unidade}) — ${movimentacao.id}`,
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: `Produto "${nome.trim()}" cadastrado e nota ${movimentacao.id} gerada.` })
    limparForm()
  }

  return (
    <div>
      <h1 className="page-title">Cadastro de produto</h1>
      <p className="page-subtitle">Nome, ID, tipo de armazenamento, fragilidade, pacote e validade — ADM e funcionário</p>

      <div className="card form-card">
        <div className="modo-tabs">
          <button type="button" className={`modo-tab ${modo === 'repor' ? 'ativo' : ''}`} onClick={() => { setModo('repor'); setMensagem(null); limparForm() }}>
            Reabastecer existente
          </button>
          <button type="button" className={`modo-tab ${modo === 'novo' ? 'ativo' : ''}`} onClick={() => { setModo('novo'); setMensagem(null); limparForm() }}>
            Cadastrar novo produto
          </button>
        </div>

        {modo === 'repor' ? (
          <form onSubmit={handleRepor} className="form">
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
            <div className="form-group">
              <label>Quantidade a adicionar</label>
              <input type="number" min="1" placeholder="Ex: 10" value={quantidade}
                onChange={(e) => { setQuantidade(e.target.value); setMensagem(null) }} />
            </div>
            <div className="form-group">
              <label>Atualizar validade <span className="label-opcional">(opcional)</span></label>
              <input type="date" value={dataValidadeRepor} onChange={(e) => setDataValidadeRepor(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Observação <span className="label-opcional">(opcional)</span></label>
              <input type="text" placeholder="Ex: Reposição mensal" value={observacao}
                onChange={(e) => setObservacao(e.target.value)} />
            </div>
            {mensagem && <div className={`form-mensagem form-mensagem--${mensagem.tipo}`}>{mensagem.texto}</div>}
            <button type="submit" className="btn btn-success">Confirmar Reposição</button>
          </form>
        ) : (
          <form onSubmit={handleNovoProduto} className="form">
            <div className="form-row">
              <div className="form-group">
                <label>Nome do produto</label>
                <input type="text" placeholder="Ex: Switch 48 Portas" value={nome}
                  onChange={(e) => { setNome(e.target.value); setMensagem(null) }} />
              </div>
              <div className="form-group">
                <label>Categoria</label>
                <select value={categoria} onChange={(e) => { setCategoria(e.target.value); setMensagem(null) }}>
                  <option value="">Selecione...</option>
                  {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Nome do pacote</label>
                <input type="text" placeholder="Ex: Caixa 10un." value={nomePacote}
                  onChange={(e) => { setNomePacote(e.target.value); setMensagem(null) }} />
              </div>
              <div className="form-group">
                <label>ID do pacote</label>
                <input type="text" placeholder="Ex: PKG-013" value={idPacote}
                  onChange={(e) => { setIdPacote(e.target.value); setMensagem(null) }} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Quantidade inicial</label>
                <input type="number" min="0" placeholder="Ex: 20" value={quantidade}
                  onChange={(e) => { setQuantidade(e.target.value); setMensagem(null) }} />
              </div>
              <div className="form-group">
                <label>Estoque mínimo</label>
                <input type="number" min="1" placeholder="Ex: 5" value={minimo}
                  onChange={(e) => { setMinimo(e.target.value); setMensagem(null) }} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Unidade</label>
                <select value={unidade} onChange={(e) => { setUnidade(e.target.value); setMensagem(null) }}>
                  <option value="">Selecione...</option>
                  {unidades.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Tipo de armazenamento</label>
                <select value={ambiente} onChange={(e) => setAmbiente(e.target.value)}>
                  <option value="fechado">Fechado (temperatura controlada)</option>
                  <option value="quente">Quente (ambiente não climatizado)</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Validade <span className="label-opcional">(opcional)</span></label>
                <input type="date" value={dataValidade} onChange={(e) => setDataValidade(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Localização no almoxarifado</label>
                <input type="text" placeholder="Ex: A1-P2" value={localizacao}
                  onChange={(e) => setLocalizacao(e.target.value)} />
              </div>
            </div>

            <div className="form-group">
              <label className="label-checkbox">
                <input type="checkbox" checked={fragil} onChange={(e) => setFragil(e.target.checked)} />
                Produto frágil
              </label>
            </div>

            {mensagem && <div className={`form-mensagem form-mensagem--${mensagem.tipo}`}>{mensagem.texto}</div>}
            <button type="submit" className="btn btn-primary">Cadastrar Produto</button>
          </form>
        )}
      </div>
    </div>
  )
}

export default AdicionarItem
