import './Sidebar.css'
import { perfilPodeAcessar, DESCRICAO_PAGINAS } from '../utils/permissoes'

const MENU = [
  { id: 'dashboard',       label: 'Dashboard',          icon: '◻' },
  { id: 'consultar',       label: 'Consultar',          icon: '⊕' },
  { id: 'estoque',         label: 'Estoque',            icon: '▤' },
  { id: 'retirada',        label: 'Retirada',           icon: '↑' },
  { id: 'adicionar',       label: 'Cadastro produto',   icon: '+' },
  { id: 'transferencia',   label: 'Transferência',      icon: '⇄' },
  { id: 'notafiscal',      label: 'Nota Fiscal',        icon: '☰' },
  { id: 'solicitacoes',    label: 'Solicitações',       icon: '✉' },
  { id: 'reorganizar',     label: 'Reorganizar',        icon: '↻' },
  { id: 'relatorio',       label: 'Relatório',          icon: '◈' },
  { id: 'perdas',          label: 'Perdas e danos',     icon: '✕' },
  { id: 'fornecedores',    label: 'Fornecedores',       icon: '◎' },
  { id: 'empresas',        label: 'Empresas',           icon: '▣' },
  { id: 'usuarios',        label: 'Usuários',           icon: '⊙' },
  { id: 'historico',       label: 'Histórico',          icon: '≡' },
  { id: 'backup',          label: 'Backup',            icon: '↓' },
  { id: 'permissoes',      label: 'Permissões',         icon: '⚙' },
]

const PERFIL_COR = {
  ADM: '#1d4ed8',
  Funcionário: '#16a34a',
  Usuário: '#6b7280',
}

function Sidebar({ paginaAtiva, onNavegar, onLogout, usuario }) {
  const menuVisivel = MENU.filter((item) => perfilPodeAcessar(usuario.perfil, item.id))

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo-card">
          <img
            className="sidebar-logo"
            src="/logo-logtech.svg"
            alt="LogTech"
            width={36}
            height={36}
          />
        </div>
        <div>
          <span className="sidebar-nome">LogTech</span>
          <span className="sidebar-sub">Controle de Estoque</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <p className="sidebar-section-label">MENU</p>
        {menuVisivel.map((item) => (
          <button
            key={item.id}
            type="button"
            title={DESCRICAO_PAGINAS[item.id] || ''}
            className={`sidebar-item ${paginaAtiva === item.id ? 'ativo' : ''}`}
            onClick={() => onNavegar(item.id)}
          >
            <span className="sidebar-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-usuario">
          <div className="sidebar-avatar" style={{ background: PERFIL_COR[usuario.perfil] }}>
            {usuario.nome.charAt(0)}
          </div>
          <div>
            <p className="sidebar-usuario-nome">{usuario.nome}</p>
            <p className="sidebar-usuario-cargo">{usuario.perfil}</p>
          </div>
        </div>
        <button type="button" className="sidebar-logout" onClick={onLogout}>Sair</button>
      </div>
    </aside>
  )
}

export default Sidebar
