import { useState } from 'react'
import './Login.css'

function Login({ usuarios, onLogin }) {
  const [usuarioInput, setUsuarioInput] = useState('')
  const [senhaInput, setSenhaInput] = useState('')
  const [erro, setErro] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const encontrado = usuarios.find(
      (u) => u.usuario === usuarioInput.trim() && u.senha === senhaInput
    )
    if (encontrado) {
      onLogin(encontrado)
    } else {
      setErro('Usuário ou senha inválidos.')
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-left">
        <div className="login-brand">
          <div className="login-logo-card">
            <img
              className="login-logo"
              src="/logo-logtech.svg"
              alt="LogTech"
              width={46}
              height={46}
            />
          </div>
          <div>
            <h1>LogTech</h1>
            <p>Sistema de Controle de Estoque</p>
          </div>
        </div>
        <div className="login-tagline">
          <h2>Gerencie seu estoque com eficiência e precisão</h2>
          <p>Controle de produtos, transferências e alertas em tempo real.</p>
        </div>
        <div className="login-usuarios-demo">
          <p className="demo-titulo">Contas disponíveis para teste:</p>
          <div className="demo-lista">
            {usuarios.map((u) => (
              <button
                key={u.id}
                type="button"
                className="demo-btn"
                onClick={() => { setUsuarioInput(u.usuario); setSenhaInput(u.senha); setErro('') }}
              >
                <span className={`demo-badge demo-badge--${u.perfil.toLowerCase().replace('á', 'a').replace('é', 'e')}`}>
                  {u.perfil}
                </span>
                <span>{u.nome}</span>
                <span className="demo-login-info">@{u.usuario} / {u.senha}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <h2>Acessar o sistema</h2>
          <p className="login-hint">Selecione uma conta ao lado ou digite manualmente</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Usuário</label>
              <input
                type="text"
                placeholder="Digite seu usuário"
                value={usuarioInput}
                onChange={(e) => { setUsuarioInput(e.target.value); setErro('') }}
              />
            </div>
            <div className="form-group">
              <label>Senha</label>
              <input
                type="password"
                placeholder="Digite sua senha"
                value={senhaInput}
                onChange={(e) => { setSenhaInput(e.target.value); setErro('') }}
              />
            </div>
            {erro && <div className="login-erro">{erro}</div>}
            <button type="submit" className="login-btn">Entrar</button>
          </form>

          <p className="login-footer">LogTech v3.0 — Projeto Acadêmico</p>
        </div>
      </div>
    </div>
  )
}

export default Login
