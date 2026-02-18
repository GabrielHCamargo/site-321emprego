import { useState, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Loader2, AlertCircle, Search } from 'lucide-react';
import { searchCandidates } from '../api/candidates';
import type { SearchCandidateResult, SearchParams } from '../types/candidates';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE_EMPRESA_VAGA } from '../config';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export function Buscar() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [results, setResults] = useState<SearchCandidateResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  const doSearch = useCallback(async () => {
    const query = inputRef.current?.value?.trim() ?? '';
    setError(null);
    setLoading(true);
    setSearched(true);
    try {
      const params: SearchParams = {
        job_title: query,
        limit: 15,
      };
      const { results: next } = await searchCandidates(params);
      setResults(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar candidatos.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="bg-white min-h-[60vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
          Portal da Empresa
        </h1>
        <p className="mt-2 text-sm sm:text-base text-gray-600">
          Busque candidatos por profissão, área ou habilidade no banco de talentos.
        </p>

        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4" dir="ltr">
          <input
            ref={inputRef}
            type="search"
            dir="ltr"
            autoComplete="off"
            placeholder="Ex: auxiliar administrativa, cozinheira, vendas..."
            defaultValue=""
            onKeyDown={(e) => e.key === 'Enter' && doSearch()}
            className="flex-1 min-w-0 px-4 py-3 rounded-xl border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[var(--color-turquesa)] focus:border-transparent text-base text-left"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
          />
          <button
            type="button"
            onClick={doSearch}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-white bg-[var(--color-turquesa)] hover:bg-[#00a89a] disabled:opacity-70 transition-colors min-h-[48px]"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" aria-hidden />
            ) : (
              <Search className="w-5 h-5" aria-hidden />
            )}
            Buscar
          </button>
        </div>

        {error && (
          <div className="mt-6 p-4 rounded-xl bg-red-50 border border-red-200 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center gap-2 text-red-700">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
            <button
              type="button"
              onClick={doSearch}
              className="sm:ml-auto px-4 py-2 rounded-lg font-medium text-red-700 bg-red-100 hover:bg-red-200 transition-colors"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {loading && (
          <p className="mt-6 text-sm text-gray-500 flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden />
            Buscando candidatos...
          </p>
        )}

        {!loading && searched && (
          <>
            <p className="mt-6 text-sm text-gray-500">
              {results.length} candidato(s) encontrado(s)
            </p>
            <div className="mt-4 space-y-4">
              {results.map((c) => (
                <CandidateCard key={c.id} candidate={c} />
              ))}
            </div>
            {results.length === 0 && (
              <p className="mt-6 text-gray-500">
                Nenhum candidato encontrado. Tente outros termos ou remova filtros.
              </p>
            )}
          </>
        )}

        {!loading && !searched && (
          <p className="mt-6 text-gray-500">
            Digite um termo (ex.: profissão ou área) e clique em Buscar.
          </p>
        )}

        <Link to="/" className="inline-flex items-center gap-2 mt-12 text-[var(--color-laranja)] font-medium hover:underline">
          <ArrowLeft className="w-4 h-4" aria-hidden />
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}

function CandidateCard({ candidate }: { candidate: SearchCandidateResult }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50/50 p-4 sm:p-6 hover:shadow-md transition-shadow">
      <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)]">
        {candidate.profession || 'Sem profissão'}
      </h3>
      <p className="mt-1 text-sm text-gray-500">
        {candidate.city && `${candidate.city}`}
        {candidate.city && candidate.accepts_freelance_or_extra && ' · '}
        {candidate.accepts_freelance_or_extra && 'Aceita freela/extra'}
      </p>
      {candidate.summary && (
        <p className="mt-3 text-gray-700 leading-relaxed">
          {candidate.summary}
        </p>
      )}
      {candidate.areas_of_interest && candidate.areas_of_interest.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {candidate.areas_of_interest.map((area) => (
            <span
              key={area}
              className="px-2.5 py-1 rounded-lg bg-[var(--color-cinza)]/50 text-xs text-gray-700"
            >
              {area}
            </span>
          ))}
        </div>
      )}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE_EMPRESA_VAGA)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-white bg-[#25D366] hover:bg-[#20BD5A] transition-colors text-sm min-h-[44px]"
      >
        <WhatsAppIcon className="w-5 h-5" />
        Criar Vaga
      </a>
    </div>
  );
}
