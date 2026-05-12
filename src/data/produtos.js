// dataValidade: string ISO YYYY-MM-DD (vazio = sem controle de validade)
// localizacao: posição física no almoxarifado (reorganização)
// ambiente: tipo de armazenamento (fechado = controlado | quente)

export const produtosIniciais = [
  { id: 1,  nome: 'Cabo de Rede Cat6',   categoria: 'Rede',         quantidade: 150, minimo: 30, unidade: 'Matriz',   ambiente: 'fechado', fragil: false, nomePacote: 'Rolo 50m',      idPacote: 'PKG-001', dataValidade: '2028-12-31', localizacao: 'A1-P1' },
  { id: 2,  nome: 'Switch 24 Portas',    categoria: 'Rede',         quantidade: 8,   minimo: 5,  unidade: 'Matriz',   ambiente: 'fechado', fragil: true,  nomePacote: 'Caixa Unit.',   idPacote: 'PKG-002', dataValidade: '',           localizacao: 'A1-P2' },
  { id: 3,  nome: 'Roteador Wi-Fi',      categoria: 'Rede',         quantidade: 3,   minimo: 5,  unidade: 'Filial A', ambiente: 'fechado', fragil: true,  nomePacote: 'Caixa Unit.',   idPacote: 'PKG-003', dataValidade: '2026-06-15', localizacao: 'B2-P1' },
  { id: 4,  nome: 'Nobreak 1500VA',      categoria: 'Energia',      quantidade: 12,  minimo: 10, unidade: 'Matriz',   ambiente: 'fechado', fragil: false, nomePacote: 'Cx. Individual',idPacote: 'PKG-004', dataValidade: '',           localizacao: 'C1-P3' },
  { id: 5,  nome: 'Estabilizador 500W',  categoria: 'Energia',      quantidade: 4,   minimo: 8,  unidade: 'Filial B', ambiente: 'quente',  fragil: false, nomePacote: 'Cx. Individual',idPacote: 'PKG-005', dataValidade: '2026-05-25', localizacao: 'C2-P1' },
  { id: 6,  nome: 'Monitor 24"',         categoria: 'Hardware',     quantidade: 20,  minimo: 5,  unidade: 'Matriz',   ambiente: 'fechado', fragil: true,  nomePacote: 'Caixa Unit.',   idPacote: 'PKG-006', dataValidade: '',           localizacao: 'D1-P1' },
  { id: 7,  nome: 'Teclado USB',         categoria: 'Periféricos',  quantidade: 35,  minimo: 10, unidade: 'Filial A', ambiente: 'fechado', fragil: false, nomePacote: 'Caixa 10un.',   idPacote: 'PKG-007', dataValidade: '2027-01-10', localizacao: 'D2-P2' },
  { id: 8,  nome: 'Mouse Óptico',        categoria: 'Periféricos',  quantidade: 40,  minimo: 10, unidade: 'Filial B', ambiente: 'fechado', fragil: false, nomePacote: 'Caixa 10un.',   idPacote: 'PKG-008', dataValidade: '2026-05-18', localizacao: 'D2-P3' },
  { id: 9,  nome: 'HD Externo 1TB',      categoria: 'Armazenamento',quantidade: 6,   minimo: 3,  unidade: 'Matriz',   ambiente: 'fechado', fragil: true,  nomePacote: 'Caixa Unit.',   idPacote: 'PKG-009', dataValidade: '',           localizacao: 'E1-P1' },
  { id: 10, nome: 'Pen Drive 64GB',      categoria: 'Armazenamento',quantidade: 2,   minimo: 10, unidade: 'Filial A', ambiente: 'fechado', fragil: false, nomePacote: 'Blister 5un.',  idPacote: 'PKG-010', dataValidade: '2026-05-12', localizacao: 'E1-P2' },
  { id: 11, nome: 'Impressora Laser',    categoria: 'Hardware',     quantidade: 5,   minimo: 2,  unidade: 'Filial B', ambiente: 'fechado', fragil: true,  nomePacote: 'Caixa Unit.',   idPacote: 'PKG-011', dataValidade: '',           localizacao: 'F1-P1' },
  { id: 12, nome: 'Headset USB',         categoria: 'Periféricos',  quantidade: 18,  minimo: 5,  unidade: 'Matriz',   ambiente: 'fechado', fragil: false, nomePacote: 'Caixa 5un.',    idPacote: 'PKG-012', dataValidade: '2026-07-01', localizacao: 'F2-P1' },
]

export const unidades = ['Matriz', 'Filial A', 'Filial B']

export const movimentacoesIniciais = [
  { id: 'NF-0001', tipo: 'entrada',       produto: 'Cabo de Rede Cat6',  quantidade: 50,  unidade: 'Matriz',   unidadeDestino: null,      usuario: 'Gustavo Pinto',  data: '08/05/2026', hora: '09:15', observacao: 'Reposição mensal' },
  { id: 'NF-0002', tipo: 'saida',         produto: 'Switch 24 Portas',   quantidade: 2,   unidade: 'Matriz',   unidadeDestino: null,      usuario: 'Guilherme Oliveira', data: '08/05/2026', hora: '10:30', observacao: 'Instalação sala de reunião' },
  { id: 'NF-0003', tipo: 'transferencia', produto: 'Teclado USB',        quantidade: 5,   unidade: 'Filial A', unidadeDestino: 'Filial B', usuario: 'Gustavo Pinto',  data: '09/05/2026', hora: '14:00', observacao: '' },
  { id: 'NF-0004', tipo: 'saida',         produto: 'Roteador Wi-Fi',     quantidade: 1,   unidade: 'Filial A', unidadeDestino: null,      usuario: 'Matheus Fernando',   data: '09/05/2026', hora: '16:45', observacao: 'Substituição de equipamento' },
  { id: 'NF-0005', tipo: 'entrada',       produto: 'Monitor 24"',        quantidade: 10,  unidade: 'Matriz',   unidadeDestino: null,      usuario: 'Guilherme Oliveira', data: '10/05/2026', hora: '08:00', observacao: 'Compra novo lote' },
]
