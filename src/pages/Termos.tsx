import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SITE_NAME } from '../config';

export function Termos() {
  return (
    <div className="bg-white min-h-[60vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16 min-w-0">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Termos de Uso e Política de Privacidade
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Última atualização: fevereiro de 2026
        </p>

        <div className="mt-8 prose prose-gray max-w-none text-gray-700 space-y-6 text-sm sm:text-base">
          {/* ========== TERMOS DE USO ========== */}
          <h2 className="text-xl font-bold text-[var(--color-azul-escuro)] mt-10 mb-4 pt-6 border-t border-gray-200">
            Termos de Uso
          </h2>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">1. Aceitação dos termos</h3>
            <p>
              Ao acessar e utilizar o site e os serviços do {SITE_NAME}, você declara ter lido, entendido e aceito estes Termos de Uso.
              Se não concordar com qualquer parte destes termos, não utilize nossos serviços.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">2. Descrição do serviço</h3>
            <p>
              O {SITE_NAME} é uma plataforma que conecta candidatos a oportunidades de emprego e empresas a candidatos,
              por meio de cadastro de currículo via WhatsApp, busca de perfis no banco de talentos e divulgação de vagas.
              O uso pode envolver interação por WhatsApp e ferramentas de busca e matching.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">3. Uso permitido</h3>
            <p>
              Você concorda em utilizar o serviço apenas para fins legítimos de recrutamento e busca de emprego,
              fornecendo informações verdadeiras e atualizadas. É vedado usar a plataforma para fins ilícitos,
              discriminatórios, para envio de spam ou para coletar dados de terceiros sem consentimento.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">4. Candidatos</h3>
            <p>
              Candidatos que se cadastrarem e autorizarem inclusão no banco de talentos concordam que seus dados
              (profissão, resumo, cidade, áreas de interesse, etc.) poderão ser exibidos às empresas que utilizam
              a busca de candidatos, conforme a Política de Privacidade abaixo.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">5. Empresas</h3>
            <p>
              Empresas que utilizam o Portal da Empresa para buscar candidatos comprometem-se a usar as informações
              apenas para fins de recrutamento e seleção, em conformidade com a legislação trabalhista e de proteção de dados.
            </p>
          </section>

          {/* ========== POLÍTICA DE PRIVACIDADE ========== */}
          <h2 className="text-xl font-bold text-[var(--color-azul-escuro)] mt-10 mb-4 pt-6 border-t border-gray-200">
            Política de Privacidade
          </h2>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">1. Quem somos</h3>
            <p>
              O {SITE_NAME} é uma plataforma que conecta candidatos e empresas por meio de cadastro de currículo via WhatsApp
              e busca no banco de talentos. Esta política descreve como tratamos seus dados pessoais.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">2. Dados que coletamos</h3>
            <p className="mb-2">Conforme o uso do serviço, podemos coletar:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Candidatos:</strong> nome, telefone, e-mail, idade, endereço (CEP, cidade, bairro, UF), formação, experiências profissionais, áreas de interesse, disponibilidade, pretensão salarial e texto de objetivos profissionais, quando fornecidos via WhatsApp ou cadastro.</li>
              <li><strong>Visitas ao site:</strong> dados técnicos de acesso (ex.: endereço IP, tipo de navegador), quando aplicável, para operação e segurança do site.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">3. Finalidade do tratamento</h3>
            <p>
              Os dados são utilizados para: (a) criar e manter seu currículo e perfil no banco de talentos; (b) permitir que empresas
              busquem candidatos por profissão/área (com exibição apenas dos dados autorizados para busca); (c) enviar mensagens
              pelo WhatsApp sobre vagas e etapas do processo; (d) operar, melhorar e garantir a segurança do serviço; (e) cumprir obrigações legais.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">4. Compartilhamento com empresas</h3>
            <p>
              Candidatos que autorizam a inclusão no banco de talentos têm parte de seus dados (como profissão, resumo, cidade,
              áreas de interesse, disponibilidade) disponibilizados às empresas que utilizam a ferramenta de busca.
              Dados de contato direto (telefone/e-mail) só são compartilhados conforme o fluxo do serviço e com sua interação (ex.: após interesse em vaga).
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">5. Base legal e seus direitos</h3>
            <p>
              O tratamento pode ter como base o consentimento, a execução de contrato ou o legítimo interesse, conforme o caso.
              Você tem direito de acesso, correção, exclusão, portabilidade e revogação do consentimento, quando aplicável,
              além de poder apresentar reclamação à autoridade de proteção de dados. Para exercer seus direitos, entre em contato
              pelo e-mail <a href="mailto:contato@321emprego.com.br" className="text-[var(--color-turquesa)] hover:underline">contato@321emprego.com.br</a>.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">6. Retenção e segurança</h3>
            <p>
              Mantemos os dados pelo tempo necessário às finalidades descritas e às obrigações legais.
              Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado, perda ou alteração indevida.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">7. Alterações</h3>
            <p>
              Estes Termos e a Política de Privacidade podem ser atualizados. Alterações relevantes serão divulgadas no site.
              O uso continuado do serviço após a publicação constitui aceitação da nova versão.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">8. Contato</h3>
            <p>
              Dúvidas: <a href="mailto:contato@321emprego.com.br" className="text-[var(--color-turquesa)] hover:underline">contato@321emprego.com.br</a>.
            </p>
          </section>
        </div>

        <Link to="/" className="inline-flex items-center gap-2 mt-10 text-[var(--color-turquesa)] font-medium hover:underline">
          <ArrowLeft className="w-4 h-4" aria-hidden />
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}
