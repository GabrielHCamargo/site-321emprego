import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SITE_NAME } from '../config';

export function Termos() {
  return (
    <div className="bg-white min-h-[60vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16 min-w-0">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Política de Privacidade e Termos de Uso — {SITE_NAME}
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Última atualização: 18 de fevereiro de 2026
        </p>

        <div className="mt-8 prose prose-gray max-w-none text-gray-700 space-y-6 text-sm sm:text-base">
          {/* ========== POLÍTICA DE PRIVACIDADE ========== */}
          <h2 className="text-xl font-bold text-[var(--color-azul-escuro)] mt-10 mb-4 pt-6 border-t border-gray-200">
            Política de Privacidade
          </h2>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Introdução</h3>
            <p>
              O {SITE_NAME} valoriza a privacidade dos usuários e está comprometido em proteger seus dados pessoais. Esta Política de Privacidade explica como coletamos, usamos, armazenamos e compartilhamos suas informações ao utilizar nosso site, aplicativo ou serviços.
            </p>
            <p>Ao utilizar o {SITE_NAME}, você concorda com as práticas descritas nesta política.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Quais dados coletamos</h3>
            <p className="mb-2"><strong>Para candidatos:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Nome completo</li>
              <li>Telefone/WhatsApp</li>
              <li>Endereço (cidade, bairro)</li>
              <li>Data de nascimento</li>
              <li>Escolaridade</li>
              <li>Experiência profissional</li>
              <li>Cursos e certificações</li>
              <li>Objetivos profissionais</li>
              <li>Disponibilidade para trabalho</li>
            </ul>
            <p className="mb-2"><strong>Para empresas:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Nome da empresa</li>
              <li>CNPJ (opcional)</li>
              <li>Nome do responsável</li>
              <li>Telefone/WhatsApp</li>
              <li>E-mail</li>
              <li>Endereço</li>
              <li>Descrição da vaga</li>
              <li>Informações sobre o processo seletivo</li>
            </ul>
            <p className="mb-2"><strong>Dados coletados automaticamente:</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Endereço IP</li>
              <li>Tipo de navegador</li>
              <li>Páginas visitadas</li>
              <li>Data e hora de acesso</li>
              <li>Cookies e tecnologias similares</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Como usamos seus dados</h3>
            <p className="mb-2"><strong>Candidatos:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Criar e armazenar seu currículo no banco de talentos</li>
              <li>Conectar você a vagas compatíveis com seu perfil</li>
              <li>Enviar notificações de oportunidades de emprego</li>
              <li>Compartilhar seus dados com empresas, apenas após seu consentimento explícito</li>
              <li>Melhorar nossos serviços e experiência do usuário</li>
            </ul>
            <p className="mb-2"><strong>Empresas:</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Processar anúncios de vagas</li>
              <li>Enviar currículos pré-selecionados de candidatos compatíveis</li>
              <li>Facilitar a comunicação sobre processos seletivos</li>
              <li>Emitir notas fiscais e cumprir obrigações legais</li>
              <li>Fornecer suporte e atendimento</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Compartilhamento de dados</h3>
            <p className="mb-2"><strong>Com quem compartilhamos:</strong></p>
            <p className="mb-2">Seus dados pessoais só serão compartilhados nas seguintes situações:</p>
            <p className="mb-2"><strong>Para candidatos:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Com empresas que anunciaram vagas compatíveis com seu perfil, apenas após você confirmar interesse na vaga específica</li>
              <li>Nunca vendemos ou repassamos seus dados a terceiros sem sua autorização</li>
            </ul>
            <p className="mb-2"><strong>Para empresas:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Com candidatos que confirmaram interesse em suas vagas</li>
              <li>Com prestadores de serviço que nos auxiliam (processamento de pagamentos, hospedagem de dados), sempre sob cláusulas de confidencialidade</li>
            </ul>
            <p className="mb-2"><strong>Situações legais:</strong></p>
            <p className="mb-2">Podemos compartilhar dados quando:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Exigido por lei ou ordem judicial</li>
              <li>Necessário para proteger nossos direitos legais</li>
              <li>Para prevenir fraudes ou atividades ilegais</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Seus direitos (LGPD)</h3>
            <p className="mb-3">De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem os seguintes direitos:</p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li><strong>Acesso:</strong> Solicitar acesso aos seus dados pessoais</li>
              <li><strong>Correção:</strong> Corrigir informações incorretas ou desatualizadas</li>
              <li><strong>Exclusão:</strong> Solicitar a exclusão dos seus dados</li>
              <li><strong>Revogação:</strong> Revogar o consentimento a qualquer momento</li>
              <li><strong>Portabilidade:</strong> Solicitar a transferência dos seus dados para outro fornecedor</li>
              <li><strong>Informação:</strong> Saber com quem compartilhamos seus dados</li>
              <li><strong>Oposição:</strong> Opor-se ao tratamento de dados em determinadas situações</li>
            </ul>
            <p className="mb-2"><strong>Como exercer seus direitos:</strong></p>
            <p className="mb-2">Para exercer qualquer um desses direitos, envie um pedido para:</p>
            <p>E-mail: <a href="mailto:contato@321emprego.com.br" className="text-[var(--color-turquesa)] hover:underline">contato@321emprego.com.br</a></p>
            <p>WhatsApp: (21) 98453-4085</p>
            <p>Responderemos sua solicitação em até 15 dias úteis.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Segurança dos dados</h3>
            <p className="mb-2">Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado, perda, destruição ou vazamento.</p>
            <p className="mb-2"><strong>Medidas de segurança:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Criptografia de dados sensíveis</li>
              <li>Controle de acesso restrito</li>
              <li>Monitoramento contínuo de sistemas</li>
              <li>Backups regulares</li>
              <li>Treinamento de equipe sobre proteção de dados</li>
            </ul>
            <p>Apesar de nossos esforços, nenhum sistema é 100% seguro. Em caso de incidente de segurança que possa afetar seus dados, você será notificado conforme exigido pela LGPD.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Retenção dos dados</h3>
            <p className="mb-2"><strong>Candidatos:</strong></p>
            <p className="mb-3">Seus dados permanecem conosco enquanto seu currículo estiver ativo no banco de talentos. Você pode solicitar a exclusão a qualquer momento.</p>
            <p className="mb-2"><strong>Empresas:</strong></p>
            <p className="mb-3">Mantemos dados pelo período necessário para prestação de serviços e cumprimento de obrigações legais (mínimo de 5 anos para fins fiscais).</p>
            <p className="mb-2"><strong>Dados excluídos:</strong></p>
            <p>Após solicitação de exclusão, seus dados serão removidos em até 48 horas, exceto quando a retenção for exigida por lei.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Cookies e tecnologias similares</h3>
            <p className="mb-2">Nosso site utiliza cookies para melhorar a experiência do usuário.</p>
            <p className="mb-2"><strong>O que são cookies:</strong></p>
            <p className="mb-2">Pequenos arquivos de texto armazenados no seu navegador que nos ajudam a:</p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Lembrar suas preferências</li>
              <li>Analisar o tráfego do site</li>
              <li>Melhorar funcionalidades</li>
              <li>Personalizar conteúdo</li>
            </ul>
            <p className="mb-2"><strong>Tipos de cookies utilizados:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Cookies essenciais: Necessários para funcionamento do site</li>
              <li>Cookies de desempenho: Analisam como você usa o site</li>
              <li>Cookies de funcionalidade: Lembram suas preferências</li>
              <li>Cookies de marketing: Personalizam anúncios (se aplicável)</li>
            </ul>
            <p className="mb-2"><strong>Como gerenciar cookies:</strong></p>
            <p>Você pode desativar cookies nas configurações do seu navegador. Note que isso pode afetar a funcionalidade do site.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Transferência internacional de dados</h3>
            <p>Atualmente, não transferimos dados pessoais para fora do Brasil. Caso isso venha a ocorrer, garantiremos proteção adequada conforme exigido pela LGPD.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Dados de menores de idade</h3>
            <p className="mb-2">Nossos serviços são destinados a maiores de 16 anos.</p>
            <p className="mb-2">Não coletamos intencionalmente dados de menores de 16 anos sem consentimento dos pais ou responsáveis.</p>
            <p>Se identificarmos que coletamos dados de menores sem autorização, excluiremos imediatamente.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Alterações nesta política</h3>
            <p className="mb-2">Podemos atualizar esta Política de Privacidade periodicamente para refletir mudanças em nossas práticas ou na legislação.</p>
            <p className="mb-2">Alterações significativas serão comunicadas por:</p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>E-mail</li>
              <li>WhatsApp</li>
              <li>Aviso no site</li>
            </ul>
            <p>A data da última atualização estará sempre no topo deste documento.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Legislação aplicável</h3>
            <p className="mb-2">Esta Política de Privacidade está em conformidade com:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Lei Geral de Proteção de Dados (LGPD – Lei 13.709/2018)</li>
              <li>Marco Civil da Internet (Lei 12.965/2014)</li>
              <li>Código de Defesa do Consumidor (Lei 8.078/1990)</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Contato do Encarregado de Dados (DPO)</h3>
            <p className="mb-2">Para dúvidas, solicitações ou reclamações relacionadas à proteção de dados:</p>
            <p className="mb-2">Encarregado de Dados (DPO): Daniel Leite</p>
            <p>E-mail: <a href="mailto:contato@321emprego.com.br" className="text-[var(--color-turquesa)] hover:underline">contato@321emprego.com.br</a> | WhatsApp: (21) 98453-4085</p>
            <p>Endereço: Teresópolis, Rio de Janeiro</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Autoridade Nacional de Proteção de Dados (ANPD)</h3>
            <p className="mb-2">Você também pode entrar em contato com a Autoridade Nacional de Proteção de Dados:</p>
            <p>Site: <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer" className="text-[var(--color-turquesa)] hover:underline">https://www.gov.br/anpd</a></p>
            <p>E-mail: atendimento@anpd.gov.br</p>
          </section>

          {/* ========== TERMOS DE USO ========== */}
          <h2 className="text-xl font-bold text-[var(--color-azul-escuro)] mt-10 mb-4 pt-6 border-t border-gray-200">
            Termos de Uso — {SITE_NAME}
          </h2>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Aceitação dos termos</h3>
            <p className="mb-2">Ao acessar ou utilizar o {SITE_NAME}, você concorda integralmente com estes Termos de Uso.</p>
            <p>Se não concordar com qualquer parte destes termos, você não deve utilizar nossos serviços.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Descrição do serviço</h3>
            <p className="mb-2">O {SITE_NAME} é uma plataforma digital que conecta candidatos a vagas de emprego e empresas a profissionais qualificados, utilizando principalmente o WhatsApp como canal de comunicação.</p>
            <p className="mb-2"><strong>Serviços oferecidos:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Criação de currículos pelo WhatsApp</li>
              <li>Banco de talentos estruturado</li>
              <li>Conexão automática entre candidatos e vagas (via inteligência artificial)</li>
              <li>Notificações de oportunidades de emprego</li>
              <li>Facilitação de contato entre empresas e candidatos</li>
            </ul>
            <p className="mb-2"><strong>O que NÃO somos:</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Não somos uma agência de empregos</li>
              <li>Não intermediamos relações trabalhistas</li>
              <li>Não garantimos contratação</li>
              <li>Não somos responsáveis por processos seletivos conduzidos pelas empresas</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Cadastro e conta</h3>
            <p className="mb-2"><strong>Requisitos:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Ser maior de 16 anos</li>
              <li>Fornecer informações verdadeiras e atualizadas</li>
              <li>Ter um número de WhatsApp ativo</li>
            </ul>
            <p className="mb-2"><strong>Responsabilidades do usuário:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Manter a confidencialidade de sua conta</li>
              <li>Atualizar informações quando necessário</li>
              <li>Notificar imediatamente sobre uso não autorizado</li>
              <li>Não compartilhar acesso com terceiros</li>
            </ul>
            <p className="mb-2"><strong>Direitos do usuário:</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Atualizar dados a qualquer momento</li>
              <li>Solicitar exclusão da conta</li>
              <li>Acessar informações armazenadas</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Uso permitido</h3>
            <p className="mb-2"><strong>Candidatos podem:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Criar e manter currículo atualizado</li>
              <li>Receber notificações de vagas compatíveis</li>
              <li>Confirmar ou recusar interesse em vagas</li>
              <li>Atualizar informações profissionais</li>
            </ul>
            <p className="mb-2"><strong>Candidatos NÃO podem:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Fornecer informações falsas ou enganosas</li>
              <li>Criar múltiplas contas</li>
              <li>Usar o serviço para fins ilícitos</li>
              <li>Assediar ou ofender empresas ou outros usuários</li>
            </ul>
            <p className="mb-2"><strong>Empresas podem:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Anunciar vagas de emprego reais</li>
              <li>Receber currículos pré-selecionados</li>
              <li>Contatar candidatos de acordo com a vaga anunciada</li>
              <li>Gerenciar processos seletivos</li>
            </ul>
            <p className="mb-2"><strong>Empresas NÃO podem:</strong></p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Anunciar vagas falsas ou enganosas</li>
              <li>Usar dados de candidatos para outros fins além do processo seletivo</li>
              <li>Repassar dados de candidatos a terceiros sem autorização</li>
              <li>Discriminar candidatos por raça, gênero, religião, orientação sexual ou qualquer outro critério ilegal</li>
              <li>Solicitar pagamento de candidatos</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Pagamentos (empresas)</h3>
            <p className="mb-2"><strong>Planos disponíveis:</strong></p>
            <p className="mb-2"><strong>Plano Avulso:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Valor: R$ 19,90 por vaga</li>
              <li>Até 5 currículos pré-selecionados por vaga</li>
              <li>Pagamento único, sem mensalidade</li>
            </ul>
            <p className="mb-2"><strong>Plano Mensal:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Valor: R$ 59,90 por mês</li>
              <li>Até 30 perfis por mês</li>
              <li>Vagas ilimitadas</li>
              <li>Agendamento de entrevistas</li>
              <li>Suporte prioritário</li>
            </ul>
            <p className="mb-2"><strong>Formas de pagamento:</strong> PIX, Cartão de crédito, Boleto bancário</p>
            <p className="mb-2"><strong>Política de reembolso:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Não há reembolso após a entrega dos currículos pré-selecionados</li>
              <li>Em caso de problemas técnicos comprovados, analisaremos caso a caso</li>
            </ul>
            <p className="mb-2"><strong>Alteração de preços:</strong></p>
            <p>Preços podem ser alterados mediante aviso prévio de 30 dias. Planos já contratados mantêm o preço até o fim do período.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Garantias e limitações</h3>
            <p className="mb-2"><strong>O que garantimos:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Pré-seleção de currículos por inteligência artificial</li>
              <li>Confirmação de interesse dos candidatos antes do envio</li>
              <li>Proteção de dados conforme LGPD</li>
              <li>Suporte durante horário comercial</li>
            </ul>
            <p className="mb-2"><strong>O que NÃO garantimos:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Contratação efetiva</li>
              <li>Qualidade técnica ou comportamental dos candidatos</li>
              <li>Permanência do candidato no emprego</li>
              <li>Veracidade de todas as informações fornecidas por usuários</li>
            </ul>
            <p className="mb-2"><strong>Limitação de responsabilidade:</strong></p>
            <p>O {SITE_NAME} não se responsabiliza por: informações falsas fornecidas por candidatos ou empresas; decisões de contratação ou não contratação; relações trabalhistas estabelecidas; danos indiretos, lucros cessantes ou prejuízos decorrentes do uso do serviço.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Propriedade intelectual</h3>
            <p className="mb-2"><strong>Conteúdo do {SITE_NAME}:</strong></p>
            <p className="mb-3">Todo conteúdo do site, incluindo textos, logos, design, software, marcas e funcionalidades, é propriedade exclusiva do {SITE_NAME}.</p>
            <p className="mb-2"><strong>Uso não autorizado — É proibido:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Copiar, reproduzir ou distribuir conteúdo sem autorização</li>
              <li>Usar marcas ou logos do {SITE_NAME}</li>
              <li>Fazer engenharia reversa do software</li>
              <li>Criar produtos ou serviços derivados</li>
            </ul>
            <p><strong>Conteúdo do usuário:</strong> Ao enviar informações (currículos, descrições de vagas), você concede ao {SITE_NAME} licença para usar, armazenar e processar esses dados conforme necessário para prestação do serviço.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Suspensão e cancelamento</h3>
            <p className="mb-2">Podemos suspender ou cancelar contas que:</p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Violem estes Termos de Uso</li>
              <li>Forneçam informações falsas</li>
              <li>Usem o serviço de forma inadequada ou ilegal</li>
              <li>Assediem outros usuários</li>
              <li>Tentem burlar sistemas de segurança</li>
            </ul>
            <p className="mb-2"><strong>Processo:</strong></p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Notificaremos o usuário antes da suspensão, quando possível</li>
              <li>Em casos graves, a suspensão pode ser imediata</li>
              <li>Usuário pode contestar a decisão em até 15 dias</li>
            </ul>
            <p><strong>Cancelamento voluntário:</strong> Você pode cancelar sua conta a qualquer momento, solicitando exclusão via E-mail: <a href="mailto:contato@321emprego.com.br" className="text-[var(--color-turquesa)] hover:underline">contato@321emprego.com.br</a></p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Isenção de garantias</h3>
            <p>O serviço é fornecido &quot;como está&quot; e &quot;conforme disponível&quot;. Não garantimos: funcionamento ininterrupto ou livre de erros; segurança absoluta contra invasões ou vazamentos; resultados específicos de uso do serviço.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Indenização</h3>
            <p>Você concorda em indenizar e isentar o {SITE_NAME} de: reclamações de terceiros decorrentes do seu uso inadequado; violações destes Termos de Uso; violações de direitos de terceiros; informações falsas fornecidas por você.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Modificações</h3>
            <p className="mb-2"><strong>Alterações nos Termos:</strong></p>
            <p className="mb-2">Podemos alterar estes Termos de Uso a qualquer momento. Alterações significativas serão comunicadas por: E-mail, WhatsApp, Aviso no site.</p>
            <p className="mb-2"><strong>Aceitação das alterações:</strong></p>
            <p>Ao continuar usando o serviço após as alterações, você concorda com os novos termos. Se não concordar, deve deixar de usar o serviço.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Lei aplicável e foro</h3>
            <p className="mb-2"><strong>Legislação:</strong></p>
            <p className="mb-3">Estes Termos de Uso são regidos pelas leis brasileiras, especialmente: Código Civil Brasileiro, Código de Defesa do Consumidor, Marco Civil da Internet, Lei Geral de Proteção de Dados.</p>
            <p><strong>Foro:</strong> Fica eleito o foro da Comarca de Teresópolis, Estado do Rio de Janeiro, para dirimir quaisquer controvérsias oriundas destes Termos de Uso, com renúncia expressa a qualquer outro, por mais privilegiado que seja.</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Disposições gerais</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong>Independência das cláusulas:</strong> Se qualquer disposição destes Termos for considerada inválida, as demais permanecem em vigor.</li>
              <li><strong>Não renúncia:</strong> A tolerância de uma parte quanto ao descumprimento de qualquer obrigação não constitui renúncia de direitos.</li>
              <li><strong>Cessão:</strong> Você não pode transferir seus direitos ou obrigações sem nossa autorização prévia.</li>
              <li><strong>Acordo integral:</strong> Estes Termos constituem o acordo integral entre você e o {SITE_NAME}.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Contato</h3>
            <p className="mb-2">Para dúvidas, sugestões ou reclamações sobre estes Termos de Uso:</p>
            <p>E-mail: <a href="mailto:contato@321emprego.com.br" className="text-[var(--color-turquesa)] hover:underline">contato@321emprego.com.br</a></p>
            <p>WhatsApp: (21) 98453-4085</p>
            <p>Endereço: São Paulo, SP</p>
            <p><strong>Horário de atendimento:</strong> Segunda a Sexta: 9h às 18h | Sábado: 9h às 13h</p>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-[var(--color-azul-escuro)] mt-6 mb-2">Declaração de consentimento</h3>
            <p className="mb-2">Ao utilizar o {SITE_NAME}, você declara que:</p>
            <ul className="list-disc pl-6 space-y-1 mb-3">
              <li>Leu e compreendeu estes Termos de Uso</li>
              <li>Leu e compreendeu a Política de Privacidade</li>
              <li>Concorda integralmente com todas as disposições</li>
              <li>Tem capacidade legal para aceitar estes termos</li>
            </ul>
            <p className="pt-4 border-t border-gray-200">
              <strong>{SITE_NAME}</strong><br />
              CNPJ: 44.363.980/0001-62<br />
              São Paulo, SP | <a href="mailto:contato@321emprego.com.br" className="text-[var(--color-turquesa)] hover:underline">contato@321emprego.com.br</a> | (21) 98453-4085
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
