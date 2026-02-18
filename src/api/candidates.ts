import type { SearchCandidateResult, SearchParams } from '../types/candidates';
import { searchCandidatesMock } from '../data/mockCandidates';
import { supabase, hasSupabase } from '../lib/supabase';

const API_BASE = import.meta.env.API_URL || '';

export interface SearchCandidatesResponse {
  results: SearchCandidateResult[];
  fromApi: boolean;
}

/** Limite máximo para evitar sobrecarga (backend e Supabase). */
const MAX_LIMIT = 50;

function clampLimit(limit: number): number {
  return Math.min(Math.max(Number(limit) || 15, 1), MAX_LIMIT);
}

/**
 * Busca candidatos (Portal da Empresa).
 * Ordem de prioridade: 1) Supabase RPC  2) API externa (API_URL)  3) Mock.
 * No frontend use apenas SUPABASE_ANON_KEY; nunca service_role.
 */
export async function searchCandidates(params: SearchParams): Promise<SearchCandidatesResponse> {
  const {
    job_title,
    location_city = null,
    is_home_office = false,
    is_freelance = false,
    limit = 15,
  } = params;

  const p_job_title = typeof job_title === 'string' ? job_title.trim() : '';
  const p_location_city = location_city ? String(location_city).trim() : null;
  const p_limit = clampLimit(limit);

  if (hasSupabase && supabase) {
    try {
      const { data, error } = await supabase.rpc('search_candidates_by_job', {
        p_job_title: p_job_title || null,
        p_location_city: p_location_city || null,
        p_is_home_office: Boolean(is_home_office),
        p_is_freelance: Boolean(is_freelance),
        p_limit: p_limit,
      });

      if (error) throw new Error(error.message);

      const results: SearchCandidateResult[] = (data ?? []).map((row: Record<string, unknown>) => ({
        id: String(row.id ?? ''),
        resume_id: String(row.resume_id ?? ''),
        user_id: String(row.user_id ?? ''),
        profession: row.profession != null ? String(row.profession) : null,
        summary: row.summary != null ? String(row.summary) : null,
        professional_objectives: row.professional_objectives != null ? String(row.professional_objectives) : null,
        areas_of_interest: Array.isArray(row.areas_of_interest) ? (row.areas_of_interest as string[]) : null,
        city: row.city != null ? String(row.city) : null,
        availability: row.availability != null ? String(row.availability) : null,
        accepts_freelance_or_extra: row.accepts_freelance_or_extra as boolean | null,
        relevance_score: Number(row.relevance_score ?? 0),
      }));

      return { results, fromApi: true };
    } catch (err) {
      throw err;
    }
  }

  if (API_BASE) {
    try {
      const res = await fetch(`${API_BASE.replace(/\/$/, '')}/api/candidates/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_title: p_job_title,
          location_city: p_location_city,
          is_home_office,
          is_freelance,
          limit: p_limit,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || data.detail || `Erro ${res.status}`);
      }

      const results: SearchCandidateResult[] = await res.json();
      return { results, fromApi: true };
    } catch (err) {
      throw err;
    }
  }

  const results = searchCandidatesMock(p_job_title || '', {
    city: p_location_city ?? undefined,
    is_freelance,
    limit: p_limit,
  });
  return { results, fromApi: false };
}
