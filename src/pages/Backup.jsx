import { useState, useEffect } from 'react'
import './Backup.css'

const DIAS_BACKUP = 7

function diasDesde(iso) {
  if (!iso) return null
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return null
  const hoje = new Date()
  return Math.floor((hoje - d) / (1000 * 60 * 60 * 24))
}

function Backup({
  produtos,
  movimentacoes,
  usuarios,
  empresas,
  fornecedores,
  solicitacoes,
  historicoAlteracoes,
  usuario,
  dataUltimoBackup,
  onBackupConcluido,
}) {
  const [ultimoBackupTexto, setUltimoBackupTexto] = useState(
    dataUltimoBackup ? new Date(dataUltimoBackup).toLocaleString('pt-BR') : null
  )
  const [mensagem, setMensagem] = useState(null)

  useEffect(() => {
    if (dataUltimoBackup) {
      setUltimoBackupTexto(new Date(dataUltimoBackup).toLocaleString('pt-BR'))
    }
  }, [dataUltimoBackup])

  const dias = diasDesde(dataUltimoBackup)
  const precisaSemanal = dias === null || dias >= DIAS_BACKUP

  function fazerBackupCompleto() {
    const dados = {
      sistema: 'LogTech v3.0',
      geradoEm: new Date().toLocaleString('pt-BR'),
      geradoPor: usuario.nome,
      perfil: usuario.perfil,
      produtos,
      movimentacoes,
      usuarios,
      empresas,
      fornecedores,
      solicitacoes,
      historicoAlteracoes,
    }

    const conteudo = JSON.stringify(dados, null, 2)
    const blob = new Blob([conteudo], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `logtech-backup-completo-${new Date().toISOString().slice(0, 10)}.json`
    link.click()
    URL.revokeObjectURL(url)

    const agora = new Date().toLocaleString('pt-BR')
    setUltimoBackupTexto(agora)
    onBackupConcluido()
    setMensagem({
      tipo: 'sucesso',
      texto: `Backup completo realizado em ${agora}. Os dados ficam protegidos no arquivo exportado e no armazenamento local do navegador.`,
    })
  }

  const estatisticas = [
    { label: 'Produtos (linhas)', valor: produtos.length },
    { label: 'Total em estoque', valor: produtos.reduce((s, p) => s + p.quantidade, 0) },
    { label: 'Movimentações / notas', valor: movimentacoes.length },
    { label: 'Usuários cadastrados', valor: usuarios.length },
  ]

  return (
    <div>
      <h1 className="page-title">Backup e segurança</h1>
      <p className="page-subtitle">Proteção dos dados — exportação e lembrete de backup semanal (RHF_8)</p>

      {precisaSemanal && (
        <div className="card backup-alerta-semanal">
          <strong>Lembrete:</strong>{' '}
          {dias === null
            ? 'Ainda não há registro de backup completo neste navegador.'
            : `O último backup completo foi há ${dias} dia(s).`}{' '}
          Recomenda-se repetir a cada {DIAS_BACKUP} dias.
        </div>
      )}

      <div className="backup-grid">
        {estatisticas.map((e) => (
          <div className="card backup-stat" key={e.label}>
            <p className="backup-stat-label">{e.label}</p>
            <p className="backup-stat-valor">{e.valor}</p>
          </div>
        ))}
      </div>

      {mensagem && (
        <div className={`form-mensagem form-mensagem--${mensagem.tipo}`} style={{ marginBottom: '20px' }}>
          {mensagem.texto}
        </div>
      )}

      <div className="backup-acoes">
        <div className="card backup-card">
          <div className="backup-card-icon backup-icon--blue">↓</div>
          <h3>Backup completo do sistema</h3>
          <p>Inclui produtos, notas, usuários, empresas, fornecedores, solicitações e histórico de alterações (JSON).</p>
          {ultimoBackupTexto && <p className="backup-ultimo">Último backup: {ultimoBackupTexto}</p>}
          <button type="button" className="btn btn-primary" onClick={fazerBackupCompleto}>
            Fazer backup agora
          </button>
        </div>

        <div className="card backup-card backup-card--info">
          <div className="backup-card-icon backup-icon--gray">☰</div>
          <h3>Segurança dos dados</h3>
          <p>
            Os dados da sessão são salvos automaticamente no <strong>localStorage</strong> do navegador (somente neste computador).
            O download do JSON serve como cópia extra e boa prática de segurança.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Backup
