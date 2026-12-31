// © 2026 GK Soluções Empresariais LTDA (CNPJ 60.180.675/0001-91) · Todos os direitos reservados. Veja LICENSE e AUTORIA.md.
// As novidades do Adevim para quem usa: a mesma lista no Meu Adevim (só as dos sistemas da pessoa) e na página pública
// /novidades/ do site. Só entra o que já está no produto, em uma frase, com os sistemas (`apps`). A mais nova primeiro.
export const NOVIDADES = Object.freeze([
  { data: '2026-12-29', titulo: '7 sistemas novos', texto: 'Operações, Contratos, Atende, Editor, Licitações, Rural e Condomínio, com a demonstração aberta.', apps: ['operacoes', 'contratos', 'atende', 'editor', 'licitacoes', 'rural', 'condominio'] },
  { data: '2026-12-28', titulo: 'Prazo dos créditos', texto: 'Veja até quando usar cada saldo de crédito de IBS e CBS, com o que vence em 6 meses e em 1 ano.', apps: ['reforma'] },
  { data: '2026-12-28', titulo: 'Ler cotação em PDF', texto: 'Solte os PDF dos fornecedores, confira os preços e veja de quem sai mais barato depois do crédito.', apps: ['reforma'] },
  { data: '2026-12-28', titulo: 'Pacote do mês para o contador', texto: 'No dia que você escolher, o contador recebe um link com os XML, o relatório e a apuração do mês.', apps: ['reforma'] },
  { data: '2026-12-27', titulo: 'Classificar produtos', texto: 'Envie a planilha, os XML ou o SPED e aprove em lote o cClassTrib de cada produto, com o motivo na lei.', apps: ['reforma'] },
  { data: '2026-12-27', titulo: 'Cruzar o SPED com os XML', texto: 'O que falta no SPED, o que está só nele e o que tem valor diferente, com o que fazer.', apps: ['reforma'] },
  { data: '2026-12-27', titulo: 'Conferir o split pelo extrato', texto: 'O extrato do banco contra o que cada venda deveria trazer, com o dossiê para contestar.', apps: ['reforma'] },
  { data: '2026-12-27', titulo: 'De quem comprar', texto: 'As cotações lado a lado com o custo depois do crédito de IBS e CBS.', apps: ['reforma'] },
  { data: '2026-12-27', titulo: 'Simples: dentro ou fora do DAS', texto: 'Quanto a sua empresa paga e quanto crédito o seu cliente recebe em cada caso.', apps: ['reforma'] },
  { data: '2026-12-27', titulo: 'Perguntar ao Adevim', texto: 'O que resolver hoje, as notas de maior risco, o que mudou na lei: pergunte sem sair do sistema em que você está.', apps: ['reforma', 'normas', 'pessoas', 'escritorio', 'seguranca', 'economia'] },
  { data: '2026-12-27', titulo: 'Impacto por produto', texto: 'Quanto o preço de cada produto muda com o IBS e a CBS, ano a ano, com as suas notas e os créditos das compras.', apps: ['reforma'] },
  { data: '2026-12-27', titulo: 'Mapa das mudanças', texto: 'Cada norma que mudou, com os roteiros e as telas a rever.', apps: ['normas'] },
  { data: '2026-12-27', titulo: 'A jornada do colaborador', texto: 'Da chegada ao próximo passo na carreira, em uma linha no Perfil 360.', apps: ['pessoas'] },
  { data: '2026-12-27', titulo: 'Preço ideal por marketplace', texto: 'O preço que dá a margem que você quer em cada canal e o lucro do mês projetado.', apps: ['ecommerce'] },
  { data: '2026-12-27', titulo: 'Da venda ao caixa', texto: 'O Painel executivo mostra em qual setor a operação trava e quanto o mês deve fechar.', apps: ['erp'] },
  { data: '2026-12-27', titulo: 'Mapa de riscos e calendário preventivo', texto: 'Os riscos de cada grupo e tudo o que vence no mês, em uma tela.', apps: ['seguranca'] },
  { data: '2026-12-27', titulo: 'Planejar', texto: 'O calendário do mês e a projeção do seu faturamento no ano.', apps: ['mei'] },
  { data: '2026-12-27', titulo: 'Adevim Flow e Adevim One', texto: 'As pendências de todos os sistemas em uma lista, com responsável, prazo e aviso no aparelho.', apps: ['erp'] },
  { data: '2026-12-27', titulo: 'Prioridade da carteira', texto: 'Quais clientes atender primeiro, com o motivo.', apps: ['escritorio'] },
  { data: '2026-12-27', titulo: 'Tela dividida e modo apresentação', texto: 'Duas telas lado a lado, as telas recentes e as suas preferências em todos os aparelhos.', apps: ['reforma', 'normas', 'pessoas', 'erp', 'escritorio', 'seguranca', 'mei', 'economia', 'ecommerce'] },
  { data: '2026-12-16', titulo: 'DIFAL de cada plataforma na margem', texto: 'A Margem real e a Formação de preço usam o DIFAL de cada marketplace.', apps: ['ecommerce'] },
  { data: '2026-12-14', titulo: 'Adevim News diário', texto: 'O informativo da Reforma de segunda a sexta às 8h, com o que mudou e o que fazer.', apps: ['reforma'] },
  { data: '2026-12-05', titulo: 'Imposto Seletivo', texto: 'Se o seu produto paga o novo imposto, quem recolhe e desde quando, com o artigo da lei.', apps: ['reforma'] },
  { data: '2026-11-26', titulo: 'O economista da empresa', texto: 'Juros, inflação e câmbio no caixa e no resultado, com cenários.', apps: ['economia'] },
]);
/** As dos sistemas pedidos (sem lista: todas), no máximo `max`. */
export const novidadesDe = (apps = null, max = 50) => NOVIDADES.filter((n) => !apps || n.apps.some((a) => apps.includes(a))).slice(0, max);
