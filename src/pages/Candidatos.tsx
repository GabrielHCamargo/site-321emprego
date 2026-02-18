import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGE_CANDIDATO } from '../config';

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE_CANDIDATO)}`;

export function Candidatos() {
  return (
    <div className="bg-white min-h-[60vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16 min-w-0">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
          Portal do Candidato
        </h1>
        <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600">
          Crie seu currículo grátis e comece a receber oportunidades pelo WhatsApp.
        </p>
        <ul className="mt-6 sm:mt-8 space-y-3 text-gray-700 text-sm sm:text-base">
          <li className="flex items-start gap-2">
            <Check className="w-5 h-5 text-[var(--color-turquesa)] flex-shrink-0 mt-0.5" strokeWidth={2} aria-hidden />
            Currículo profissional em 3 minutos, pelo WhatsApp
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-5 h-5 text-[var(--color-turquesa)] flex-shrink-0 mt-0.5" strokeWidth={2} aria-hidden />
            Conexão automática com vagas compatíveis com seu perfil
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-5 h-5 text-[var(--color-turquesa)] flex-shrink-0 mt-0.5" strokeWidth={2} aria-hidden />
            Notificações em tempo real quando surgirem vagas
          </li>
          <li className="flex items-start gap-2">
            <Check className="w-5 h-5 text-[var(--color-turquesa)] flex-shrink-0 mt-0.5" strokeWidth={2} aria-hidden />
            100% gratuito, sem taxas nem mensalidades
          </li>
        </ul>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 sm:mt-10 inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-4 rounded-xl font-semibold text-white bg-[#25D366] hover:bg-[#20BD5A] transition-colors shadow-md min-h-[48px]"
        >
          <WhatsAppIcon className="w-5 h-5" />
          Abrir WhatsApp e criar currículo
        </a>
        <p className="mt-6 text-sm text-gray-500">
          Você será redirecionado para o WhatsApp. Nosso atendimento te guia em poucos passos.
        </p>
        <Link to="/" className="inline-flex items-center gap-2 mt-10 text-[var(--color-turquesa)] font-medium hover:underline">
          <ArrowLeft className="w-4 h-4" aria-hidden />
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}
