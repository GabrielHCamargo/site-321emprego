import type { SearchCandidateResult } from '../types/candidates';

/**
 * Dados mock no padrão de search_candidates_by_job (migration 026).
 * Usado na Página 2 para testar full text search até a API existir.
 */
export const MOCK_CANDIDATES: SearchCandidateResult[] = [
  {
    id: 'a1b2c3d4-0001-4000-8000-000000000001',
    resume_id: 'a1b2c3d4-0001-4000-8000-000000000011',
    user_id: 'a1b2c3d4-0001-4000-8000-000000000021',
    profession: 'Auxiliar Administrativa',
    summary: 'Experiência em rotinas administrativas, atendimento e organização de documentos.',
    professional_objectives: 'Atuar na área administrativa com possibilidade de crescimento.',
    areas_of_interest: ['Administrativo', 'Atendimento', 'Escritório'],
    city: 'Teresópolis',
    availability: 'Imediato',
    accepts_freelance_or_extra: false,
    relevance_score: 0.95,
  },
  {
    id: 'a1b2c3d4-0002-4000-8000-000000000002',
    resume_id: 'a1b2c3d4-0002-4000-8000-000000000012',
    user_id: 'a1b2c3d4-0002-4000-8000-000000000022',
    profession: 'Auxiliar de Produção',
    summary: 'Trabalho em linha de produção, controle de qualidade e expedição.',
    professional_objectives: 'Consolidar experiência na indústria e evoluir para encarregado.',
    areas_of_interest: ['Produção', 'Indústria', 'Qualidade'],
    city: 'Teresópolis',
    availability: 'Imediato',
    accepts_freelance_or_extra: true,
    relevance_score: 0.88,
  },
  {
    id: 'a1b2c3d4-0003-4000-8000-000000000003',
    resume_id: 'a1b2c3d4-0003-4000-8000-000000000013',
    user_id: 'a1b2c3d4-0003-4000-8000-000000000023',
    profession: 'Cozinheira Geral',
    summary: 'Cozinha caseira e industrial. Confeitaria básica e higiene de alimentos.',
    professional_objectives: 'Trabalhar em restaurante ou padaria em tempo integral.',
    areas_of_interest: ['Alimentação', 'Cozinha', 'Confeitaria'],
    city: 'Teresópolis',
    availability: '15 dias',
    accepts_freelance_or_extra: true,
    relevance_score: 0.82,
  },
  {
    id: 'a1b2c3d4-0004-4000-8000-000000000004',
    resume_id: 'a1b2c3d4-0004-4000-8000-000000000014',
    user_id: 'a1b2c3d4-0004-4000-8000-000000000024',
    profession: 'Vendedor(a)',
    summary: 'Vendas no varejo, metas e atendimento ao cliente. Experiência em lojas.',
    professional_objectives: 'Atuar em vendas com comissão e plano de carreira.',
    areas_of_interest: ['Vendas', 'Atendimento', 'Varejo'],
    city: 'Rio de Janeiro',
    availability: 'Imediato',
    accepts_freelance_or_extra: false,
    relevance_score: 0.79,
  },
  {
    id: 'a1b2c3d4-0005-4000-8000-000000000005',
    resume_id: 'a1b2c3d4-0005-4000-8000-000000000015',
    user_id: 'a1b2c3d4-0005-4000-8000-000000000025',
    profession: 'Entregador / Motoboy',
    summary: 'Entrega em região metropolitana. CNH categoria A. Conhecimento da cidade.',
    professional_objectives: 'Trabalhar com entregas ou aplicativos em período integral.',
    areas_of_interest: ['Entrega', 'Logística', 'Motoboy'],
    city: 'Teresópolis',
    availability: 'Imediato',
    accepts_freelance_or_extra: true,
    relevance_score: 0.75,
  },
  {
    id: 'a1b2c3d4-0006-4000-8000-000000000006',
    resume_id: 'a1b2c3d4-0006-4000-8000-000000000016',
    user_id: 'a1b2c3d4-0006-4000-8000-000000000026',
    profession: 'Assistente de Recursos Humanos',
    summary: 'Suporte em admissão, folha de pagamento e treinamento. Conhecimento em eSocial.',
    professional_objectives: 'Crescer na área de RH e atuar em empresas de médio porte.',
    areas_of_interest: ['RH', 'Administrativo', 'Recrutamento'],
    city: 'Teresópolis',
    availability: '30 dias',
    accepts_freelance_or_extra: false,
    relevance_score: 0.71,
  },
];

/**
 * Simula full text search nos mocks (busca em profession, summary, professional_objectives, areas_of_interest).
 * Quando a API existir, substituir por chamada a search_candidates_by_job.
 */
export function searchCandidatesMock(
  jobTitle: string,
  options: { city?: string | null; is_home_office?: boolean; is_freelance?: boolean; limit?: number } = {}
): SearchCandidateResult[] {
  const { city, is_freelance = false, limit = 15 } = options;
  const query = jobTitle.trim().toLowerCase();
  if (!query) {
    return MOCK_CANDIDATES.slice(0, limit);
  }
  const terms = query.split(/\s+/).filter(Boolean);
  const scored = MOCK_CANDIDATES.map((c) => {
    const text = [
      c.profession,
      c.summary,
      c.professional_objectives,
      c.areas_of_interest?.join(' '),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    const matchCount = terms.filter((t) => text.includes(t)).length;
    const relevance = terms.length ? matchCount / terms.length : 0;
    return { ...c, relevance_score: relevance };
  });
  let filtered = scored.filter((c) => c.relevance_score > 0);
  if (city) {
    filtered = filtered.filter((c) => c.city?.toLowerCase() === city.toLowerCase());
  }
  if (is_freelance) {
    filtered = filtered.filter((c) => c.accepts_freelance_or_extra === true);
  }
  filtered.sort((a, b) => b.relevance_score - a.relevance_score);
  return filtered.slice(0, limit);
}
