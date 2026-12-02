import { site } from '../config'
import { mountLegalPage } from './LegalPage'

const contact = (lang: 'pt' | 'en') =>
  site.supportEmail ? (
    <div className="legal__card">
      <p>
        <strong>{lang === 'pt' ? 'Fale com a gente' : 'Contact us'}</strong>
      </p>
      <p>
        <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
      </p>
    </div>
  ) : null

mountLegalPage({
  page: 'suporte',
  eyebrow: 'Fachina',
  title: 'Suporte',
  meta: 'Perguntas frequentes e contato',
  children: (
    <>
      {contact('pt')}

      <h2>As fotos são apagadas na hora?</h2>
      <p>
        Não. O swipe só marca a foto. Nada é apagado até você confirmar na aba Revisão. Mesmo depois disso, as fotos
        ficam no álbum "Apagados" do app Fotos por cerca de 30 dias.
      </p>

      <h2>O app envia minhas fotos para algum lugar?</h2>
      <p>Não. Toda a análise acontece no seu iPhone. O Fachina não tem servidores e não coleta dados.</p>

      <h2>Dei acesso só a algumas fotos. E agora?</h2>
      <p>
        O app funciona com acesso limitado, mostrando só as fotos liberadas. Para liberar todas, vá em Ajustes ›
        Apps › Fachina › Fotos › Acesso Total.
      </p>

      <h2>Como cancelo a assinatura?</h2>
      <p>Nos Ajustes do iPhone, toque no seu nome › Assinaturas › Fachina.</p>

      <h2>Troquei de iPhone e perdi o Pro.</h2>
      <p>
        Abra a tela do Fachina Pro e toque em "Restaurar compras". Use o mesmo Apple ID da compra.
      </p>

      <h2>Meu progresso some se eu trocar de iPhone?</h2>
      <p>Sim. O progresso fica só no aparelho, para que nada saia dele.</p>
    </>
  ),
  english: (
    <>
      <h1>Support</h1>
      <p className="legal__meta">FAQ and contact</p>

      {contact('en')}

      <h2>Are photos deleted right away?</h2>
      <p>
        No. Swiping only marks a photo. Nothing is deleted until you confirm on the Review tab. Even then, photos stay
        in the Photos app's "Recently Deleted" album for about 30 days.
      </p>

      <h2>Does the app send my photos anywhere?</h2>
      <p>No. All analysis happens on your iPhone. Fachina has no servers and collects no data.</p>

      <h2>I only allowed access to some photos. What now?</h2>
      <p>
        The app works with limited access and shows only the allowed photos. To allow all, go to Settings › Apps ›
        Fachina › Photos › Full Access.
      </p>

      <h2>How do I cancel my subscription?</h2>
      <p>In iPhone Settings, tap your name › Subscriptions › Fachina.</p>

      <h2>I switched iPhones and lost Pro.</h2>
      <p>Open the Fachina Pro screen and tap "Restore Purchases". Use the same Apple ID you bought with.</p>

      <h2>Does my progress carry over to a new iPhone?</h2>
      <p>No. Progress stays on the device, so nothing leaves it.</p>
    </>
  ),
})
