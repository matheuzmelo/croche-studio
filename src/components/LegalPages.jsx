import { ArrowLeft } from 'lucide-react'
import { SITE } from '../lib/site.js'

function PageShell({ title, subtitle, onBack, children }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <button
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-soft ring-1 ring-black/5 transition hover:bg-babypink dark:bg-slate-700 dark:text-slate-200 dark:ring-white/5"
      >
        <ArrowLeft size={16} /> Voltar ao app
      </button>

      <article className="rounded-3xl bg-white p-8 shadow-soft ring-1 ring-black/5 dark:bg-slate-800 dark:ring-white/5">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-sm font-medium text-slate-400">{subtitle}</p>
        )}
        <div className="prose-cozy mt-6 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {children}
        </div>
      </article>
    </div>
  )
}

function H2({ children }) {
  return (
    <h2 className="pt-2 text-base font-bold text-slate-800 dark:text-slate-100">
      {children}
    </h2>
  )
}

const updated = 'Última atualização: julho de 2026'

export function PrivacyPolicy({ onBack }) {
  return (
    <PageShell title="Política de Privacidade" subtitle={updated} onBack={onBack}>
      <p>
        Esta Política de Privacidade descreve como o {SITE.name} ("nós", "site")
        trata as informações ao utilizar nossa aplicação. Ao usar o site, você
        concorda com as práticas aqui descritas, em conformidade com a{' '}
        {SITE.jurisdiction}.
      </p>

      <H2>1. Dados que coletamos</H2>
      <p>
        O {SITE.name} funciona majoritariamente no seu navegador. As receitas de
        crochê, o tema (claro/escuro) e suas preferências são salvos localmente
        no seu dispositivo através do <em>localStorage</em> e{' '}
        <strong>não são enviados aos nossos servidores</strong>.
      </p>

      <H2>2. Cookies e tecnologias semelhantes</H2>
      <p>
        Utilizamos armazenamento local para lembrar suas preferências. Também
        podemos exibir anúncios por meio de parceiros, que utilizam cookies para
        personalizar conteúdo e medir desempenho — somente após o seu
        consentimento no banner de cookies.
      </p>

      <H2>3. Publicidade do Google (AdSense)</H2>
      <p>
        Este site pode utilizar o Google AdSense. Fornecedores terceirizados,
        incluindo o Google, usam cookies para exibir anúncios com base em visitas
        anteriores do usuário a este e a outros sites. O Google utiliza cookies
        de publicidade que permitem veicular anúncios com base nas visitas dos
        usuários.
      </p>
      <p>
        Você pode desativar a publicidade personalizada acessando as{' '}
        <a
          className="font-semibold text-pinkPop underline"
          href="https://www.google.com/settings/ads"
          target="_blank"
          rel="noreferrer"
        >
          Configurações de anúncios do Google
        </a>
        . Para saber como o Google usa dados, visite{' '}
        <a
          className="font-semibold text-pinkPop underline"
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noreferrer"
        >
          policies.google.com/technologies/partner-sites
        </a>
        .
      </p>

      <H2>4. Seus direitos (LGPD)</H2>
      <p>
        Você pode, a qualquer momento, limpar os dados armazenados pelo site
        apagando o cache/armazenamento local do navegador. Como não coletamos
        dados pessoais em servidores, não mantemos registros que possam
        identificá-lo.
      </p>

      <H2>5. Contato</H2>
      <p>
        Em caso de dúvidas sobre esta política, entre em contato pelo e-mail{' '}
        <a
          className="font-semibold text-pinkPop underline"
          href={`mailto:${SITE.contactEmail}`}
        >
          {SITE.contactEmail}
        </a>
        .
      </p>
    </PageShell>
  )
}

export function TermsOfUse({ onBack }) {
  return (
    <PageShell title="Termos de Uso" subtitle={updated} onBack={onBack}>
      <p>
        Ao acessar e utilizar o {SITE.name}, você concorda com estes Termos de
        Uso. Se não concordar, por favor não utilize o site.
      </p>

      <H2>1. Uso do serviço</H2>
      <p>
        O {SITE.name} é uma ferramenta gratuita para criar, visualizar e exportar
        gráficos de crochê. Você é responsável pelo conteúdo das receitas que
        cria e importa.
      </p>

      <H2>2. Propriedade intelectual</H2>
      <p>
        O código, a marca e o design do site pertencem aos seus autores. As
        receitas criadas por você permanecem de sua autoria.
      </p>

      <H2>3. Isenção de garantias</H2>
      <p>
        O serviço é fornecido "no estado em que se encontra", sem garantias de
        que estará livre de erros. Não nos responsabilizamos por perdas de dados
        armazenados localmente no seu navegador.
      </p>

      <H2>4. Alterações</H2>
      <p>
        Podemos atualizar estes termos periodicamente. O uso contínuo do site após
        alterações implica aceitação dos novos termos.
      </p>

      <H2>5. Contato</H2>
      <p>
        Dúvidas? Escreva para{' '}
        <a
          className="font-semibold text-pinkPop underline"
          href={`mailto:${SITE.contactEmail}`}
        >
          {SITE.contactEmail}
        </a>
        .
      </p>
    </PageShell>
  )
}

export function About({ onBack }) {
  return (
    <PageShell title="Sobre & Contato" onBack={onBack}>
      <p>
        O {SITE.name} nasceu do amor pelo crochê e pela tecnologia. Nosso objetivo
        é ajudar artesãos a transformar receitas em texto em gráficos visuais
        bonitos e fáceis de seguir — tudo direto no navegador, sem cadastro.
      </p>

      <H2>O que você pode fazer</H2>
      <ul className="list-inside list-disc space-y-1">
        <li>Escrever receitas com uma linguagem simples de pontos de crochê.</li>
        <li>Gerar gráficos circulares e lineares automaticamente.</li>
        <li>Alternar tema claro/escuro e salvar tudo no seu dispositivo.</li>
        <li>Exportar seus gráficos em PDF e fazer backup em JSON.</li>
      </ul>

      <H2>Contato</H2>
      <p>
        Sugestões, elogios ou reportar um problema? Fale com a gente pelo e-mail{' '}
        <a
          className="font-semibold text-pinkPop underline"
          href={`mailto:${SITE.contactEmail}`}
        >
          {SITE.contactEmail}
        </a>
        .
      </p>
    </PageShell>
  )
}
