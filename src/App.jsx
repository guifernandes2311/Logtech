import { useState, useEffect, useCallback } from 'react'
import { produtosIniciais, movimentacoesIniciais } from './data/produtos'
import { mesclarUsuariosSalvosComArquivo } from './data/usuarios'
import { empresasIniciais } from './data/empresas'
import { fornecedoresIniciais } from './data/fornecedores'
import { perfilPodeAcessar } from './utils/permissoes'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Estoque from './pages/Estoque'
import Retirada from './pages/Retirada'
import AdicionarItem from './pages/AdicionarItem'
import Transferencia from './pages/Transferencia'
import Consultar from './pages/Consultar'
import NotaFiscal from './pages/NotaFiscal'
import Relatorio from './pages/Relatorio'
import CadastroUsuario from './pages/CadastroUsuario'
import CadastroEmpresa from './pages/CadastroEmpresa'
import CadastroFornecedor from './pages/CadastroFornecedor'
import Backup from './pages/Backup'
import Permissoes from './pages/Permissoes'
import PerdasDanos from './pages/PerdasDanos'
import Solicitacoes from './pages/Solicitacoes'
import HistoricoAlteracoes from './pages/HistoricoAlteracoes'
import ReorganizarEstoque from './pages/ReorganizarEstoque'
import Sidebar from './components/Sidebar'

const STORAGE_KEY = 'logtech_estado_v3'

function carregarEstadoSalvo() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

function normalizarProduto(p) {
  return {
    ...p,
    dataValidade: p.dataValidade ?? '',
    localizacao: p.localizacao ?? '',
  }
}

const salvo = carregarEstadoSalvo()

function App() {
  const [usuario, setUsuario] = useState(null)
  const [paginaAtiva, setPaginaAtiva] = useState('dashboard')
  const [produtos, setProdutos] = useState(
    (salvo?.produtos || produtosIniciais).map(normalizarProduto)
  )
  const [movimentacoes, setMovimentacoes] = useState(salvo?.movimentacoes || movimentacoesIniciais)
  const [usuarios, setUsuarios] = useState(() =>
    mesclarUsuariosSalvosComArquivo(salvo?.usuarios)
  )
  const [empresas, setEmpresas] = useState(salvo?.empresas || empresasIniciais)
  const [fornecedores, setFornecedores] = useState(salvo?.fornecedores || fornecedoresIniciais)
  const [solicitacoes, setSolicitacoes] = useState(salvo?.solicitacoes || [])
  const [historicoAlteracoes, setHistoricoAlteracoes] = useState(salvo?.historicoAlteracoes || [])
  const [dataUltimoBackup, setDataUltimoBackup] = useState(salvo?.dataUltimoBackup || null)

  useEffect(() => {
    const payload = {
      produtos,
      movimentacoes,
      usuarios,
      empresas,
      fornecedores,
      solicitacoes,
      historicoAlteracoes,
      dataUltimoBackup,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }, [
    produtos,
    movimentacoes,
    usuarios,
    empresas,
    fornecedores,
    solicitacoes,
    historicoAlteracoes,
    dataUltimoBackup,
  ])

  const registrarHistorico = useCallback((entrada) => {
    const item = {
      id: `H-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      tipo: entrada.tipo || 'geral',
      modulo: entrada.modulo || 'Sistema',
      descricao: entrada.descricao,
      usuario: entrada.usuario,
      dataHora: new Date().toLocaleString('pt-BR'),
    }
    setHistoricoAlteracoes((h) => [item, ...h].slice(0, 400))
  }, [])

  function handleLogin(usuarioEncontrado) {
    setUsuario(usuarioEncontrado)
    setPaginaAtiva('dashboard')
  }

  function handleLogout() {
    setUsuario(null)
    setPaginaAtiva('dashboard')
  }

  function registrarMovimentacao(novaMovimentacao) {
    setMovimentacoes((prev) => [...prev, novaMovimentacao])
  }

  useEffect(() => {
    if (!usuario) return
    if (!perfilPodeAcessar(usuario.perfil, paginaAtiva)) {
      setPaginaAtiva('dashboard')
    }
  }, [usuario, paginaAtiva])

  useEffect(() => {
    setUsuario((sessao) => {
      if (!sessao) return sessao
      const naLista = usuarios.find((u) => u.id === sessao.id)
      if (!naLista) return sessao
      if (
        naLista.nome === sessao.nome &&
        naLista.perfil === sessao.perfil &&
        naLista.usuario === sessao.usuario &&
        naLista.empresa === sessao.empresa &&
        naLista.telefone === sessao.telefone &&
        naLista.cnpj === sessao.cnpj &&
        naLista.endereco === sessao.endereco &&
        naLista.senha === sessao.senha
      ) {
        return sessao
      }
      return naLista
    })
  }, [usuarios])

  if (!usuario) {
    return <Login usuarios={usuarios} onLogin={handleLogin} />
  }

  const propsOperacao = {
    produtos,
    onAtualizar: setProdutos,
    movimentacoes,
    onRegistrarMovimentacao: registrarMovimentacao,
    onRegistrarHistorico: registrarHistorico,
    usuario,
  }

  function renderizarPagina() {
    switch (paginaAtiva) {
      case 'dashboard':
        return <Dashboard produtos={produtos} />
      case 'consultar':
        return <Consultar produtos={produtos} movimentacoes={movimentacoes} />
      case 'estoque':
        return <Estoque produtos={produtos} />
      case 'retirada':
        return <Retirada {...propsOperacao} />
      case 'adicionar':
        return <AdicionarItem {...propsOperacao} />
      case 'transferencia':
        return <Transferencia {...propsOperacao} />
      case 'notafiscal':
        return <NotaFiscal movimentacoes={movimentacoes} />
      case 'relatorio':
        return <Relatorio produtos={produtos} movimentacoes={movimentacoes} />
      case 'usuarios':
        return (
          <CadastroUsuario
            usuarios={usuarios}
            setUsuarios={setUsuarios}
            onRegistrarHistorico={registrarHistorico}
            usuarioLogado={usuario}
          />
        )
      case 'empresas':
        return (
          <CadastroEmpresa
            empresas={empresas}
            setEmpresas={setEmpresas}
            onRegistrarHistorico={registrarHistorico}
            usuario={usuario}
          />
        )
      case 'fornecedores':
        return (
          <CadastroFornecedor
            fornecedores={fornecedores}
            setFornecedores={setFornecedores}
            onRegistrarHistorico={registrarHistorico}
            usuario={usuario}
          />
        )
      case 'backup':
        return (
          <Backup
            produtos={produtos}
            movimentacoes={movimentacoes}
            usuarios={usuarios}
            empresas={empresas}
            fornecedores={fornecedores}
            solicitacoes={solicitacoes}
            historicoAlteracoes={historicoAlteracoes}
            usuario={usuario}
            dataUltimoBackup={dataUltimoBackup}
            onBackupConcluido={() => setDataUltimoBackup(new Date().toISOString())}
          />
        )
      case 'permissoes':
        return <Permissoes />
      case 'perdas':
        return <PerdasDanos {...propsOperacao} />
      case 'solicitacoes':
        return (
          <Solicitacoes
            {...propsOperacao}
            solicitacoes={solicitacoes}
            setSolicitacoes={setSolicitacoes}
          />
        )
      case 'historico':
        return <HistoricoAlteracoes historico={historicoAlteracoes} />
      case 'reorganizar':
        return (
          <ReorganizarEstoque
            produtos={produtos}
            onAtualizar={setProdutos}
            onRegistrarHistorico={registrarHistorico}
            usuario={usuario}
          />
        )
      default:
        return <Dashboard produtos={produtos} />
    }
  }

  return (
    <div className="layout">
      <Sidebar
        paginaAtiva={paginaAtiva}
        onNavegar={setPaginaAtiva}
        onLogout={handleLogout}
        usuario={usuario}
      />
      <main className="main-content">{renderizarPagina()}</main>
    </div>
  )
}

export default App
