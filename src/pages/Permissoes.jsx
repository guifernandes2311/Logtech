import { PAGINAS_POR_PERFIL, DESCRICAO_PAGINAS } from '../utils/permissoes'
import './Permissoes.css'

const PERFIS = ['ADM', 'Funcionário', 'Usuário']

function Permissoes() {
  const paginas = Object.keys(PAGINAS_POR_PERFIL)

  return (
    <div>
      <h1 className="page-title">Permissões de acesso</h1>
      <p className="page-subtitle">Cada perfil acessa apenas as funções permitidas (RHF_12) — somente ADM visualiza esta tela</p>

      <div className="card permissoes-card">
        <table className="tabela permissoes-tabela">
          <thead>
            <tr>
              <th>Função / tela</th>
              {PERFIS.map((p) => (
                <th key={p} className="permissoes-th-perfil">{p}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginas.map((pid) => (
              <tr key={pid}>
                <td>
                  <span className="permissoes-nome">{DESCRICAO_PAGINAS[pid]}</span>
                  <p className="permissoes-desc">Código interno: {pid}</p>
                </td>
                {PERFIS.map((p) => (
                  <td key={p} className="permissoes-celula">
                    {PAGINAS_POR_PERFIL[pid].includes(p) ? (
                      <span className="permissoes-sim">Sim</span>
                    ) : (
                      <span className="permissoes-nao">—</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Permissoes
