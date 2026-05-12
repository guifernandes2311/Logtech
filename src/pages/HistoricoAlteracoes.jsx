import './HistoricoAlteracoes.css'

function HistoricoAlteracoes({ historico }) {
  return (
    <div>
      <h1 className="page-title">Histórico de alterações</h1>
      <p className="page-subtitle">Registro de mudanças no estoque e nos cadastros — quem fez e quando (RHF_15)</p>

      <div className="card historico-card">
        {historico.length === 0 ? (
          <p className="historico-vazio">Nenhum registro ainda. Alterações passarão a aparecer aqui.</p>
        ) : (
          <ul className="historico-lista">
            {historico.map((h) => (
              <li key={h.id} className="historico-item">
                <div className="historico-top">
                  <span className="historico-modulo">{h.modulo || 'Sistema'}</span>
                  <span className="historico-data">{h.dataHora}</span>
                </div>
                <p className="historico-desc">{h.descricao}</p>
                <p className="historico-usuario">Por: <strong>{h.usuario}</strong></p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default HistoricoAlteracoes
