import { href, site } from '../config'
import { mountLegalPage } from './mountLegalPage'
import './privacidade.css'

mountLegalPage({
  page: 'privacidade',
  eyebrow: 'Fachina',
  title: 'Política de privacidade',
  meta: `Atualizada em ${site.privacyUpdatedAt}`,
  children: (
    <>
      <div className="legal__card">
        <p><strong>O Fachina analisa suas fotos no seu iPhone.</strong></p>
        <p>Sem cadastro, anúncios ou rastreamento.</p>
      </div>

      <h2>Suas fotos</h2>
      <p>
        O app pede acesso à sua biblioteca de fotos para mostrar e apagar as fotos que você escolher. Toda a
        análise (fotos parecidas, grupos e tamanhos) acontece no próprio aparelho. O Fachina não envia fotos
        nem miniaturas para análise.
      </p>

      <h2>Localização nas informações da foto</h2>
      <p>
        Nas versões que mostram o nome do lugar, o Fachina só busca esse nome quando você abre as informações
        de uma foto com localização. Para isso, o app envia à Apple a latitude e a longitude registradas na foto,
        arredondadas para quatro casas decimais. A consulta não inclui a imagem, a data nem o identificador
        da foto. A resposta fica na memória do app para evitar consultas repetidas.
      </p>

      <h2>Dados que coletamos</h2>
      <p>
        O app Fachina não coleta nem vende seus dados. O app não tem servidores próprios e não usa ferramentas de
        análise de uso, publicidade ou rastreamento.
      </p>

      <h2>Medição do site</h2>
      <p>
        A landing page usa o Google Analytics para medir visitas, origem de campanha e cliques para a
        App Store. A medição começa automaticamente quando você abre a página e pode usar cookies.
        Você pode desativar a coleta neste navegador pelo botão Medição do site, no rodapé da landing page.
        Essa medição se aplica apenas ao site.
      </p>

      <h2>Dados guardados no aparelho</h2>
      <p>
        Seu progresso de revisão, as decisões de manter ou apagar, o índice visual das fotos e suas preferências
        ficam salvos só no seu iPhone. Ao apagar o app, esses dados são apagados junto.
      </p>

      <h2>Assinaturas</h2>
      <p>
        Compras e assinaturas são processadas pela Apple. Não recebemos seus dados de pagamento; a Apple informa ao
        app apenas se a assinatura está ativa.
      </p>

      <h2>Notificações</h2>
      <p>O lembrete diário é uma notificação local, agendada no próprio aparelho, e pode ser desligado a qualquer momento.</p>

      <h2>Permissões</h2>
      <p>Se você revogar o acesso às fotos nos Ajustes do iOS, o app perde o acesso na hora.</p>

      <h2>Mudanças nesta política</h2>
      <p>Se esta política mudar, a data no topo da página será atualizada.</p>

      <h2>Contato</h2>
      <p>
        Dúvidas sobre privacidade: veja a página de <a href={href('/suporte/')}>suporte</a>.
      </p>
    </>
  ),
  english: (
    <>
      <h1>Privacy Policy</h1>
      <p className="legal__meta">Updated {site.privacyUpdatedAtEn}</p>

      <div className="legal__card">
        <p><strong>Fachina analyzes your photos on your iPhone.</strong></p>
        <p>No account, ads or tracking.</p>
      </div>

      <h2>Your photos</h2>
      <p>
        The app asks for access to your photo library to show and delete the photos you choose. All analysis
        (similar photos, groups and sizes) happens on the device. Fachina does not upload photos or thumbnails
        for analysis.
      </p>

      <h2>Location in photo details</h2>
      <p>
        In versions that display place names, Fachina only contacts Apple for a place name when you open the
        details of a photo that has a location. The app sends Apple the latitude and longitude recorded in
        the photo, rounded to four decimal places. The request does not include the photo, its date or its
        identifier. The app keeps the result in memory to avoid repeated requests.
      </p>

      <h2>Data we collect</h2>
      <p>
        The Fachina app does not collect or sell your data. The app has no servers of its own and uses no analytics, advertising
        or tracking tools.
      </p>

      <h2>Website analytics</h2>
      <p>
        The landing page uses Google Analytics to measure visits, campaign sources, and clicks to the
        App Store. Measurement starts automatically when you open the page and may use cookies.
        You can turn off collection in this browser using the Site analytics button in the landing page footer.
        This measurement applies only to the website.
      </p>

      <h2>Data stored on the device</h2>
      <p>
        Your review progress, keep or delete decisions, the visual index of your photos and your preferences are
        stored only on your iPhone. Deleting the app deletes them too.
      </p>

      <h2>Subscriptions</h2>
      <p>
        Purchases and subscriptions are processed by Apple. We never receive your payment details; Apple only tells
        the app whether your subscription is active.
      </p>

      <h2>Notifications</h2>
      <p>The daily reminder is a local notification scheduled on the device and can be turned off at any time.</p>

      <h2>Permissions</h2>
      <p>If you revoke photo access in iOS Settings, the app loses access immediately.</p>

      <h2>Changes to this policy</h2>
      <p>If this policy changes, the date at the top of this section will be updated.</p>

      <h2>Contact</h2>
      <p>
        Privacy questions: see the <a href={href('/suporte/#en')}>support</a> page.
      </p>
    </>
  ),
})
