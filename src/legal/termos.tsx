import { href, site } from '../config'
import { mountLegalPage } from './mountLegalPage'

const APPLE_EULA = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/'

mountLegalPage({
  page: 'termos',
  eyebrow: 'Fachina',
  title: 'Termos de uso',
  meta: `Atualizados em ${site.legalUpdatedAt}`,
  children: (
    <>
      <h2>Licença de uso</h2>
      <p>
        O uso do Fachina segue o{' '}
        <a href={APPLE_EULA}>Contrato de Licença de Usuário Final padrão da Apple</a> (EULA), complementado pelos
        termos abaixo.
      </p>

      <h2>Fachina Pro</h2>
      <p>O Fachina pode ser usado de graça. Recursos extras ficam no Fachina Pro, uma assinatura com duas opções:</p>
      <ul>
        <li>Mensal, renovada a cada mês;</li>
        <li>Anual, renovada a cada ano, com período de teste grátis quando oferecido.</li>
      </ul>
      <p>Os preços aparecem no app antes da compra, na moeda da sua conta da App Store.</p>

      <h2>Cobrança e renovação</h2>
      <ul>
        <li>O pagamento é cobrado na sua conta Apple ao confirmar a compra.</li>
        <li>
          A assinatura renova automaticamente, a menos que seja cancelada pelo menos 24 horas antes do fim do
          período atual.
        </li>
        <li>A renovação é cobrada nas 24 horas anteriores ao fim do período, pelo mesmo valor.</li>
        <li>
          Se houver teste grátis, a parte não usada dele é perdida ao assinar antes do fim do teste.
        </li>
      </ul>

      <h2>Cancelamento e reembolso</h2>
      <p>
        Você pode gerenciar ou cancelar a assinatura nos Ajustes do iPhone, em seu nome › Assinaturas. O cancelamento
        vale a partir do próximo período. Pedidos de reembolso são feitos diretamente à Apple, em{' '}
        <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
      </p>

      <h2>Suas fotos</h2>
      <p>
        O Fachina só apaga fotos depois da sua confirmação na tela de revisão. Fotos apagadas vão para o álbum
        "Apagados" do app Fotos, onde ficam por cerca de 30 dias antes de serem removidas de vez. Mantenha um backup
        das fotos importantes.
      </p>

      <h2>Privacidade</h2>
      <p>
        Veja a <a href={href('/privacidade/')}>política de privacidade</a>.
      </p>
    </>
  ),
  english: (
    <>
      <h1>Terms of Use</h1>
      <p className="legal__meta">Updated {site.legalUpdatedAtEn}</p>

      <h2>License</h2>
      <p>
        Use of Fachina is governed by Apple's <a href={APPLE_EULA}>Standard End User License Agreement</a> (EULA),
        supplemented by the terms below.
      </p>

      <h2>Fachina Pro</h2>
      <p>Fachina can be used for free. Extra features are part of Fachina Pro, a subscription with two options:</p>
      <ul>
        <li>Monthly, renewed every month;</li>
        <li>Yearly, renewed every year, with a free trial when offered.</li>
      </ul>
      <p>Prices are shown in the app before purchase, in your App Store account's currency.</p>

      <h2>Billing and renewal</h2>
      <ul>
        <li>Payment is charged to your Apple Account at confirmation of purchase.</li>
        <li>The subscription renews automatically unless canceled at least 24 hours before the end of the current period.</li>
        <li>Renewal is charged within 24 hours before the end of the period, at the same price.</li>
        <li>Any unused portion of a free trial is forfeited when you subscribe before the trial ends.</li>
      </ul>

      <h2>Cancellation and refunds</h2>
      <p>
        You can manage or cancel your subscription in iPhone Settings › your name › Subscriptions. Cancellation takes
        effect at the next period. Refund requests go to Apple at{' '}
        <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
      </p>

      <h2>Your photos</h2>
      <p>
        Fachina only deletes photos after you confirm them on the review screen. Deleted photos go to the Photos app's
        "Recently Deleted" album, where they stay for about 30 days before being removed for good. Keep a backup of
        important photos.
      </p>

      <h2>Privacy</h2>
      <p>
        See the <a href={href('/privacidade/#en')}>privacy policy</a>.
      </p>
    </>
  ),
})
