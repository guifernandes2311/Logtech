/**
 * Matriz de permissões por perfil (RHF_12).
 * Cada página só aparece se o perfil estiver na lista.
 */
export const PAGINAS_POR_PERFIL = {
  dashboard: ['ADM', 'Funcionário', 'Usuário'],
  consultar: ['ADM', 'Funcionário', 'Usuário'],
  estoque: ['ADM', 'Funcionário', 'Usuário'],
  retirada: ['ADM', 'Funcionário', 'Usuário'],
  adicionar: ['ADM', 'Funcionário'],
  transferencia: ['ADM', 'Funcionário', 'Usuário'],
  notafiscal: ['ADM', 'Funcionário', 'Usuário'],
  relatorio: ['ADM', 'Funcionário'],
  usuarios: ['ADM'],
  empresas: ['ADM', 'Funcionário'],
  fornecedores: ['ADM', 'Funcionário'],
  backup: ['ADM', 'Funcionário'],
  reorganizar: ['ADM', 'Funcionário', 'Usuário'],
  perdas: ['ADM', 'Funcionário'],
  solicitacoes: ['ADM', 'Funcionário', 'Usuário'],
  historico: ['ADM', 'Funcionário'],
  permissoes: ['ADM'],
}

export function perfilPodeAcessar(perfil, paginaId) {
  const lista = PAGINAS_POR_PERFIL[paginaId]
  if (!lista) return false
  return lista.includes(perfil)
}

/** Descrições para a tela "Permissões" (somente leitura). */
export const DESCRICAO_PAGINAS = {
  dashboard: 'Painel com métricas e alertas',
  consultar: 'Pesquisar produto por nome ou ID',
  estoque: 'Listagem completa do estoque',
  retirada: 'Saída manual de produtos',
  adicionar: 'Cadastro e reposição de produtos',
  transferencia: 'Movimentação entre unidades',
  notafiscal: 'Consulta de notas de entrada/saída',
  relatorio: 'Relatórios consolidados',
  usuarios: 'Cadastro de usuários do sistema',
  empresas: 'Cadastro de empresas',
  fornecedores: 'Cadastro de fornecedores',
  backup: 'Exportação e lembrete de backup',
  reorganizar: 'Ajustar localização no almoxarifado',
  perdas: 'Registrar perdas, vencidos ou danificados',
  solicitacoes: 'Solicitar material (com aprovação)',
  historico: 'Histórico de alterações no sistema',
  permissoes: 'Esta tela — visão das permissões',
}
