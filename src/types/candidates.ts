/**
 * Tipo de retorno da função search_candidates_by_job (migration 026).
 * Usado na Página 2 (Buscar) e nos mocks.
 */
export interface SearchCandidateResult {
  id: string;
  resume_id: string;
  user_id: string;
  profession: string | null;
  summary: string | null;
  professional_objectives: string | null;
  areas_of_interest: string[] | null;
  city: string | null;
  availability: string | null;
  accepts_freelance_or_extra: boolean | null;
  relevance_score: number;
}

export interface SearchParams {
  job_title: string;
  location_city?: string | null;
  is_home_office?: boolean;
  is_freelance?: boolean;
  limit?: number;
}
