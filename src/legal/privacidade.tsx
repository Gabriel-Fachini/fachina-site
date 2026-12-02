import { href, site } from '../config'
import { mountLegalPage } from './LegalPage'

mountLegalPage({
  page: 'privacidade',
  eyebrow: 'Fachina',
  title: 'Política de privacidade',
  meta: `Atualizada em ${site.legalUpdatedAt}`,
  children: (
    <>
      <div className="legal__card">
        <p><strong>Resumo: nada sai do seu iPhone.</strong></p>
        <p>O Fachina não coleta, não envia e não vende nenhum dado seu.</p>
      </div>

      <h2>Suas fotos</h2>
      <p>
        O app pede acesso à sua biblioteca de fotos para mostrar e apagar as fotos que você escolher. Toda a
        análise (fotos parecidas, grupos e tamanhos) acontece no próprio aparelho. Nenhuma foto, miniatura ou
        informação sobre elas é enviada para fora do seu iPhone.
      </p>

      <h2>Dados que coletamos</h2>
      <p>
        Nenhum. O Fachina não tem servidores, não pede cadastro e não usa ferramentas de analytics, publicidade ou
        rastreamento.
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
      <p className="legal__meta">Updated {site.legalUpdatedAtEn}</p>

      <div className="legal__card">
        <p><strong>In short: nothing leaves your iPhone.</strong></p>
        <p>Fachina does not collect, send or sell any of your data.</p>
      </div>

      <h2>Your photos</h2>
      <p>
        The app asks for access to your photo library to show and delete the photos you choose. All analysis
        (similar photos, groups and sizes) happens on the device. No photo, thumbnail or information about them
        ever leaves your iPhone.
      </p>

      <h2>Data we collect</h2>
      <p>None. Fachina has no servers, no sign-up and no analytics, advertising or tracking tools.</p>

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
