/**
 * Contas de demonstração. O app mescla estes registros com o que está no
 * localStorage (mesmo id): nome, login, perfil etc. vêm deste arquivo ao
 * recarregar a página; a senha continua sendo a que estiver salva no navegador,
 * se o usuário já tiver alterado no sistema.
 */
export const usuariosIniciais = [
  {
    id: 1,
    nome: 'Gustavo Pinto',
    empresa: 'LogTech LTDA',
    telefone: '(11) 98765-4321',
    cnpj: '12.345.678/0001-90',
    endereco: 'Rua das Tecnologias, 100 — São Paulo/SP',
    perfil: 'ADM',
    usuario: 'admin',
    senha: '1234',
  },
  {
    id: 2,
    nome: 'Guilherme Oliveira',
    empresa: 'LogTech LTDA',
    telefone: '(11) 91234-5678',
    cnpj: '12.345.678/0001-90',
    endereco: 'Rua das Tecnologias, 100 — São Paulo/SP',
    perfil: 'Funcionário',
    usuario: 'gui',
    senha: '1234',
  },
  {
    id: 3,
    nome: 'Matheus Fernando',
    empresa: 'Filial A Comércio',
    telefone: '(21) 99876-5432',
    cnpj: '98.765.432/0002-11',
    endereco: 'Av. Brasil, 500 — Rio de Janeiro/RJ',
    perfil: 'Usuário',
    usuario: 'matheus',
    senha: '1234',
  },
]

const idsDoArquivo = new Set(usuariosIniciais.map((u) => u.id))

/**
 * @param {unknown} salvos - `usuarios` vindos do localStorage (ou null).
 * @returns {typeof usuariosIniciais}
 */
export function mesclarUsuariosSalvosComArquivo(salvos) {
  if (!Array.isArray(salvos) || salvos.length === 0) {
    return usuariosIniciais.map((u) => ({ ...u }))
  }
  const porId = new Map(salvos.map((u) => [u.id, u]))
  const mesclados = usuariosIniciais.map((seed) => {
    const prev = porId.get(seed.id)
    if (!prev) return { ...seed }
    return {
      ...prev,
      ...seed,
      senha:
        typeof prev.senha === 'string' && prev.senha.length > 0
          ? prev.senha
          : seed.senha,
    }
  })
  const soNoStorage = salvos.filter((u) => !idsDoArquivo.has(u.id))
  return [...mesclados, ...soNoStorage]
}
