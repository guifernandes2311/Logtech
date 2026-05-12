import { useState } from 'react'
import './CadastroUsuario.css'
import './FormPage.css'

function CadastroFornecedor({ fornecedores, setFornecedores, onRegistrarHistorico, usuario }) {
  const [mostrarForm, setMostrarForm] = useState(false)
  const [mensagem, setMensagem] = useState(null)
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [cnpj, setCnpj] = useState('')
  const [endereco, setEndereco] = useState('')

  function limpar() {
    setNome(''); setTelefone(''); setCnpj(''); setEndereco('')
  }

  function handleCadastrar(e) {
    e.preventDefault()
    if (!nome.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o nome do fornecedor.' }); return }
    if (!cnpj.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o CNPJ.' }); return }

    const novoId = fornecedores.length ? Math.max(...fornecedores.map((f) => f.id)) + 1 : 1
    const novo = {
      id: novoId,
      nome: nome.trim(),
      telefone: telefone.trim(),
      cnpj: cnpj.trim(),
      endereco: endereco.trim(),
    }
    setFornecedores([...fornecedores, novo])
    onRegistrarHistorico({
      tipo: 'cadastro',
      modulo: 'Fornecedor',
      descricao: `Fornecedor "${novo.nome}" cadastrado`,
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: 'Fornecedor cadastrado.' })
    limpar()
    setMostrarForm(false)
  }

  function handleRemover(id) {
    const rem = fornecedores.find((f) => f.id === id)
    setFornecedores(fornecedores.filter((f) => f.id !== id))
    onRegistrarHistorico({
      tipo: 'exclusao',
      modulo: 'Fornecedor',
      descricao: `Fornecedor "${rem?.nome || id}" removido`,
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: 'Fornecedor removido.' })
  }

  return (
    <div>
      <div className="usuarios-header">
        <div>
          <h1 className="page-title">Fornecedores</h1>
          <p className="page-subtitle">Cadastro com nome, telefone, CNPJ e endereço</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => { setMostrarForm(!mostrarForm); setMensagem(null) }}>
          {mostrarForm ? 'Cancelar' : '+ Novo fornecedor'}
        </button>
      </div>

      {mensagem && (
        <div className={`form-mensagem form-mensagem--${mensagem.tipo}`} style={{ marginBottom: '16px' }}>
          {mensagem.texto}
        </div>
      )}

      {mostrarForm && (
        <div className="card form-card" style={{ marginBottom: '20px' }}>
          <h3 className="form-titulo">Novo fornecedor</h3>
          <form onSubmit={handleCadastrar} className="form">
            <div className="form-row">
              <div className="form-group">
                <label>Nome</label>
                <input value={nome} onChange={(e) => { setNome(e.target.value); setMensagem(null) }} placeholder="Nome fantasia" />
              </div>
              <div className="form-group">
                <label>CNPJ</label>
                <input value={cnpj} onChange={(e) => { setCnpj(e.target.value); setMensagem(null) }} placeholder="00.000.000/0001-00" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Telefone</label>
                <input value={telefone} onChange={(e) => setTelefone(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Endereço</label>
                <input value={endereco} onChange={(e) => setEndereco(e.target.value)} placeholder="Opcional" />
              </div>
            </div>
            <button type="submit" className="btn btn-primary">Salvar</button>
          </form>
        </div>
      )}

      <div className="card usuarios-tabela-card">
        <table className="tabela">
          <thead>
            <tr>
              <th>Nome</th>
              <th>CNPJ</th>
              <th>Telefone</th>
              <th>Endereço</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {fornecedores.map((f) => (
              <tr key={f.id}>
                <td className="tabela-nome">{f.nome}</td>
                <td><code style={{ fontSize: '12px' }}>{f.cnpj}</code></td>
                <td>{f.telefone || '—'}</td>
                <td style={{ maxWidth: '260px', fontSize: '12.5px' }}>{f.endereco || '—'}</td>
                <td>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleRemover(f.id)}>Remover</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CadastroFornecedor
