import { useState, useEffect } from 'react'
import './CadastroUsuario.css'
import './FormPage.css'

const PERFIS = ['ADM', 'Funcionário', 'Usuário']

const PERFIL_COR = {
  ADM: 'badge-blue',
  Funcionário: 'badge-green',
  Usuário: 'badge-secondary',
}

function CadastroUsuario({ usuarios, setUsuarios, onRegistrarHistorico, usuarioLogado }) {
  const [mostrarForm, setMostrarForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [mensagem, setMensagem] = useState(null)
  const [nome, setNome] = useState('')
  const [empresa, setEmpresa] = useState('')
  const [telefone, setTelefone] = useState('')
  const [cnpj, setCnpj] = useState('')
  const [endereco, setEndereco] = useState('')
  const [perfil, setPerfil] = useState('Funcionário')
  const [usuarioLogin, setUsuarioLogin] = useState('')
  const [senha, setSenha] = useState('')

  const usuarioEmEdicao = editingId ? usuarios.find((u) => u.id === editingId) : null

  useEffect(() => {
    if (!usuarioEmEdicao) return
    setNome(usuarioEmEdicao.nome)
    setEmpresa(usuarioEmEdicao.empresa)
    setTelefone(usuarioEmEdicao.telefone || '')
    setCnpj(usuarioEmEdicao.cnpj)
    setEndereco(usuarioEmEdicao.endereco || '')
    setPerfil(usuarioEmEdicao.perfil)
    setUsuarioLogin(usuarioEmEdicao.usuario)
    setSenha('')
  }, [editingId, usuarioEmEdicao])

  function limpar() {
    setNome(''); setEmpresa(''); setTelefone(''); setCnpj('')
    setEndereco(''); setPerfil('Funcionário'); setUsuarioLogin(''); setSenha('')
  }

  function handleCadastrar(e) {
    e.preventDefault()
    if (!nome.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o nome.' }); return }
    if (!empresa.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe a empresa.' }); return }
    if (!cnpj.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o CNPJ.' }); return }
    if (!usuarioLogin.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o login do usuário.' }); return }
    if (!senha.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe a senha.' }); return }

    const jaExiste = usuarios.some((u) => u.usuario === usuarioLogin.trim())
    if (jaExiste) { setMensagem({ tipo: 'erro', texto: 'Esse nome de usuário já está em uso.' }); return }

    const novoId = usuarios.length ? Math.max(...usuarios.map((u) => u.id)) + 1 : 1
    const novoUsuario = {
      id: novoId,
      nome: nome.trim(),
      empresa: empresa.trim(),
      telefone: telefone.trim(),
      cnpj: cnpj.trim(),
      endereco: endereco.trim(),
      perfil,
      usuario: usuarioLogin.trim(),
      senha: senha.trim(),
    }

    setUsuarios([...usuarios, novoUsuario])
    onRegistrarHistorico({
      tipo: 'cadastro',
      modulo: 'Usuário',
      descricao: `Usuário "${novoUsuario.nome}" cadastrado (${novoUsuario.perfil}) — login @${novoUsuario.usuario}`,
      usuario: usuarioLogado.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: `Usuário "${nome.trim()}" cadastrado com sucesso.` })
    limpar()
    setMostrarForm(false)
  }

  function handleSalvarEdicao(e) {
    e.preventDefault()
    if (!editingId || !usuarioEmEdicao) return
    if (!nome.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o nome.' }); return }
    if (!empresa.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe a empresa.' }); return }
    if (!cnpj.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o CNPJ.' }); return }
    if (!usuarioLogin.trim()) { setMensagem({ tipo: 'erro', texto: 'Informe o login do usuário.' }); return }

    const loginTrim = usuarioLogin.trim()
    const jaExiste = usuarios.some((u) => u.usuario === loginTrim && u.id !== editingId)
    if (jaExiste) { setMensagem({ tipo: 'erro', texto: 'Esse nome de usuário já está em uso.' }); return }

    const senhaFinal = senha.trim() ? senha.trim() : usuarioEmEdicao.senha
    const atualizado = {
      ...usuarioEmEdicao,
      nome: nome.trim(),
      empresa: empresa.trim(),
      telefone: telefone.trim(),
      cnpj: cnpj.trim(),
      endereco: endereco.trim(),
      perfil,
      usuario: loginTrim,
      senha: senhaFinal,
    }

    setUsuarios(usuarios.map((u) => (u.id === editingId ? atualizado : u)))
    onRegistrarHistorico({
      tipo: 'alteracao',
      modulo: 'Usuário',
      descricao: `Usuário "${atualizado.nome}" atualizado (${atualizado.perfil}) — @${atualizado.usuario}`,
      usuario: usuarioLogado.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: `Dados de "${atualizado.nome}" salvos.` })
    setEditingId(null)
    limpar()
  }

  function handleRemover(id) {
    if (id === 1) { setMensagem({ tipo: 'erro', texto: 'Não é possível remover o administrador principal.' }); return }
    const rem = usuarios.find((u) => u.id === id)
    setUsuarios(usuarios.filter((u) => u.id !== id))
    onRegistrarHistorico({
      tipo: 'exclusao',
      modulo: 'Usuário',
      descricao: `Usuário "${rem?.nome || id}" removido`,
      usuario: usuarioLogado.nome,
    })
    setMensagem({ tipo: 'sucesso', texto: 'Usuário removido.' })
  }

  return (
    <div>
      <div className="usuarios-header">
        <div>
          <h1 className="page-title">Usuários</h1>
          <p className="page-subtitle">Cadastro vinculado à empresa — apenas ADM</p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            const next = !mostrarForm
            setMostrarForm(next)
            setEditingId(null)
            setMensagem(null)
          }}
        >
          {mostrarForm ? 'Cancelar' : '+ Novo usuário'}
        </button>
      </div>

      {mensagem && (
        <div className={`form-mensagem form-mensagem--${mensagem.tipo}`} style={{ marginBottom: '16px' }}>
          {mensagem.texto}
        </div>
      )}

      {editingId && usuarioEmEdicao && (
        <div className="card form-card" style={{ marginBottom: '20px' }}>
          <h3 className="form-titulo">Editar usuário</h3>
          <form onSubmit={handleSalvarEdicao} className="form">
            <div className="form-row">
              <div className="form-group">
                <label>Nome completo</label>
                <input type="text" placeholder="Ex: João Santos" value={nome}
                  onChange={(e) => { setNome(e.target.value); setMensagem(null) }} />
              </div>
              <div className="form-group">
                <label>Perfil</label>
                <select value={perfil} onChange={(e) => setPerfil(e.target.value)}>
                  {PERFIS.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Empresa</label>
                <input type="text" placeholder="Ex: LogTech LTDA" value={empresa}
                  onChange={(e) => { setEmpresa(e.target.value); setMensagem(null) }} />
              </div>
              <div className="form-group">
                <label>CNPJ</label>
                <input type="text" placeholder="Ex: 00.000.000/0001-00" value={cnpj}
                  onChange={(e) => { setCnpj(e.target.value); setMensagem(null) }} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Telefone</label>
                <input type="text" placeholder="Ex: (11) 99999-0000" value={telefone}
                  onChange={(e) => setTelefone(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Endereço</label>
                <input type="text" placeholder="Rua, número — Cidade/UF" value={endereco}
                  onChange={(e) => setEndereco(e.target.value)} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Usuário (login)</label>
                <input type="text" placeholder="Ex: joao.santos" value={usuarioLogin}
                  onChange={(e) => { setUsuarioLogin(e.target.value); setMensagem(null) }} />
              </div>
              <div className="form-group">
                <label>Nova senha</label>
                <input type="password" placeholder="Deixe em branco para manter a atual" value={senha}
                  onChange={(e) => { setSenha(e.target.value); setMensagem(null) }} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button type="submit" className="btn btn-primary">Salvar alterações</button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => { setEditingId(null); limpar(); setMensagem(null) }}
              >
                Cancelar edição
              </button>
            </div>
          </form>
        </div>
      )}

      {mostrarForm && (
        <div className="card form-card" style={{ marginBottom: '20px' }}>
          <h3 className="form-titulo">Cadastrar novo usuário</h3>
          <form onSubmit={handleCadastrar} className="form">
            <div className="form-row">
              <div className="form-group">
                <label>Nome completo</label>
                <input type="text" placeholder="Ex: João Santos" value={nome}
                  onChange={(e) => { setNome(e.target.value); setMensagem(null) }} />
              </div>
              <div className="form-group">
                <label>Perfil</label>
                <select value={perfil} onChange={(e) => setPerfil(e.target.value)}>
                  {PERFIS.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Empresa</label>
                <input type="text" placeholder="Ex: LogTech LTDA" value={empresa}
                  onChange={(e) => { setEmpresa(e.target.value); setMensagem(null) }} />
              </div>
              <div className="form-group">
                <label>CNPJ</label>
                <input type="text" placeholder="Ex: 00.000.000/0001-00" value={cnpj}
                  onChange={(e) => { setCnpj(e.target.value); setMensagem(null) }} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Telefone</label>
                <input type="text" placeholder="Ex: (11) 99999-0000" value={telefone}
                  onChange={(e) => setTelefone(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Endereço</label>
                <input type="text" placeholder="Rua, número — Cidade/UF" value={endereco}
                  onChange={(e) => setEndereco(e.target.value)} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Usuário (login)</label>
                <input type="text" placeholder="Ex: joao.santos" value={usuarioLogin}
                  onChange={(e) => { setUsuarioLogin(e.target.value); setMensagem(null) }} />
              </div>
              <div className="form-group">
                <label>Senha</label>
                <input type="password" placeholder="Crie uma senha" value={senha}
                  onChange={(e) => { setSenha(e.target.value); setMensagem(null) }} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary">Cadastrar usuário</button>
          </form>
        </div>
      )}

      <div className="card usuarios-tabela-card" style={{ overflowX: 'auto' }}>
        <table className="tabela">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Perfil</th>
              <th>Empresa</th>
              <th>CNPJ</th>
              <th>Telefone</th>
              <th>Login</th>
              <th style={{ minWidth: '140px' }}></th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id}>
                <td className="tabela-nome">{u.nome}</td>
                <td><span className={`badge ${PERFIL_COR[u.perfil] || 'badge-blue'}`}>{u.perfil}</span></td>
                <td>{u.empresa}</td>
                <td><code style={{ fontSize: '12px' }}>{u.cnpj}</code></td>
                <td>{u.telefone || '—'}</td>
                <td><code style={{ fontSize: '12px' }}>@{u.usuario}</code></td>
                <td>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => {
                        setEditingId(u.id)
                        setMostrarForm(false)
                        setMensagem(null)
                      }}
                    >
                      Editar
                    </button>
                    {u.id !== 1 && (
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => handleRemover(u.id)}>
                        Remover
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CadastroUsuario
