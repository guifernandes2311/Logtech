import { useState, useEffect } from 'react'
import { chaveProdutoLinha } from '../utils/produtoChave'
import './ReorganizarEstoque.css'
import './FormPage.css'

function ReorganizarEstoque({ produtos, onAtualizar, onRegistrarHistorico, usuario }) {
  const [linhas, setLinhas] = useState([])
  const [mensagem, setMensagem] = useState(null)

  useEffect(() => {
    setLinhas(
      produtos.map((p) => ({
        chave: chaveProdutoLinha(p),
        nome: p.nome,
        unidade: p.unidade,
        localizacao: p.localizacao || '',
      }))
    )
  }, [produtos])

  function atualizarLocal(chave, valor) {
    setLinhas(linhas.map((l) => (l.chave === chave ? { ...l, localizacao: valor } : l)))
  }

  function handleSalvar(e) {
    e.preventDefault()
    const mapa = {}
    linhas.forEach((l) => { mapa[l.chave] = l.localizacao.trim() })
    const novos = produtos.map((p) => ({
      ...p,
      localizacao: mapa[chaveProdutoLinha(p)] ?? p.localizacao,
    }))
    onAtualizar(novos)
    onRegistrarHistorico({
      tipo: 'estoque',
      modulo: 'Reorganizar estoque',
      descricao: 'Localização física no almoxarifado atualizada (reforma / rearranjo)',
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: 'Localizações salvas com sucesso.' })
  }

  return (
    <div>
      <h1 className="page-title">Reorganizar estoque</h1>
      <p className="page-subtitle">Defina a posição física de cada item (corredor, prateleira) após reforma ou rearranjo</p>

      {mensagem && (
        <div className={`form-mensagem form-mensagem--${mensagem.tipo}`} style={{ marginBottom: '16px' }}>
          {mensagem.texto}
        </div>
      )}

      <form onSubmit={handleSalvar}>
        <div className="card reorganizar-card">
          <table className="tabela">
            <thead>
              <tr>
                <th>Produto</th>
                <th>Unidade</th>
                <th>Localização no almoxarifado</th>
              </tr>
            </thead>
            <tbody>
              {linhas.map((l) => (
                <tr key={l.chave}>
                  <td className="tabela-nome">{l.nome}</td>
                  <td>{l.unidade}</td>
                  <td>
                    <input
                      className="reorganizar-input"
                      value={l.localizacao}
                      onChange={(e) => atualizarLocal(l.chave, e.target.value)}
                      placeholder="Ex: A1-P2"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button type="submit" className="btn btn-primary reorganizar-btn">Salvar alterações</button>
      </form>
    </div>
  )
}

export default ReorganizarEstoque
