import { useState } from 'react'
import './CadastroEmpresa.css'
import './CadastroUsuario.css'
import './FormPage.css'

function CadastroEmpresa({ empresas, setEmpresas, onRegistrarHistorico, usuario }) {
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
    if (!nome.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o nome da empresa.' }); return }
    if (!cnpj.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o CNPJ.' }); return }
    if (!endereco.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o endereço.' }); return }

    const novoId = empresas.length ? Math.max(...empresas.map((x) => x.id)) + 1 : 1
    const nova = {
      id: novoId,
      nome: nome.trim(),
      telefone: telefone.trim(),
      cnpj: cnpj.trim(),
      endereco: endereco.trim(),
    }
    setEmpresas([...empresas, nova])
    onRegistrarHistorico({
      tipo: 'cadastro',
      modulo: 'Empresa',
      descricao: `Empresa "${nova.nome}" cadastrada (CNPJ ${nova.cnpj})`,
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: 'Empresa cadastrada com sucesso.' })
    limpar()
    setMostrarForm(false)
  }

  function handleRemover(id) {
    if (empresas.length <= 1) {
      setMensagem({ tipo: 'erro', texto: 'Mantenha ao menos uma empresa cadastrada.' })
      return
    }
    const rem = empresas.find((e) => e.id === id)
    setEmpresas(empresas.filter((e) => e.id !== id))
    onRegistrarHistorico({
      tipo: 'exclusao',
      modulo: 'Empresa',
      descricao: `Empresa "${rem?.nome || id}" removida`,
      usuario: usuario.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: 'Empresa removida.' })
  }

  return (
    <div>
      <div className="usuarios-header">
        <div>
          <h1 className="page-title">Empresas</h1>
          <p className="page-subtitle">Cadastro de empresas — nome, telefone, CNPJ e endereço</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => { setMostrarForm(!mostrarForm); setMensagem(null) }}>
          {mostrarForm ? 'Cancelar' : '+ Nova empresa'}
        </button>
      </div>

      {mensagem && (
        <div className={`form-mensagem form-mensagem--${mensagem.tipo}`} style={{ marginBottom: '16px' }}>
          {mensagem.texto}
        </div>
      )}

      {mostrarForm && (
        <div className="card form-card" style={{ marginBottom: '20px' }}>
          <h3 className="form-titulo">Nova empresa</h3>
          <form onSubmit={handleCadastrar} className="form">
            <div className="form-row">
              <div className="form-group">
                <label>Nome da empresa</label>
                <input value={nome} onChange={(e) => { setNome(e.target.value); setMensagem(null) }} placeholder="Razão social ou nome fantasia" />
              </div>
              <div className="form-group">
                <label>CNPJ</label>
                <input value={cnpj} onChange={(e) => { setCnpj(e.target.value); setMensagem(null) }} placeholder="00.000.000/0001-00" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Telefone</label>
                <input value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="(00) 00000-0000" />
              </div>
              <div className="form-group">
                <label>Endereço</label>
                <input value={endereco} onChange={(e) => { setEndereco(e.target.value); setMensagem(null) }} placeholder="Rua, número — Cidade/UF" />
              </div>
            </div>
            <button type="submit" className="btn btn-primary">Salvar empresa</button>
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
            {empresas.map((e) => (
              <tr key={e.id}>
                <td className="tabela-nome">{e.nome}</td>
                <td><code style={{ fontSize: '12px' }}>{e.cnpj}</code></td>
                <td>{e.telefone || '—'}</td>
                <td style={{ maxWidth: '280px', fontSize: '12.5px' }}>{e.endereco}</td>
                <td>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleRemover(e.id)}>Remover</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CadastroEmpresa
