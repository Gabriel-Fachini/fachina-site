import { href, site } from '../config'
import { mountLegalPage } from './mountLegalPage'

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
      <p>
        O Fachina analisa as fotos no seu iPhone. Nas versões que mostram o nome do lugar, ao abrir as informações
        de uma foto com localização, o app pode consultar a Apple com as coordenadas arredondadas. A foto não vai
        junto. Saiba mais na <a href={href('/privacidade/')}>política de privacidade</a>.
      </p>

      <h2>Meus dados vão para anunciantes?</h2>
      <p>
        O Fachina não envia fotos, vídeos, nomes de arquivos, localização nem dados da galeria a anunciantes.
        A partir da versão 1.2.2, o iOS pode atribuir uma instalação a uma campanha sem identificar você.
        O envio de etapas de uso e assinatura é opcional. A medição direta com Meta e TikTok, incluindo
        identificadores do aparelho, exige uma segunda escolha e a permissão de rastreamento do iOS.
        Você pode desativá-la em Ajustes › Política de privacidade no app.
      </p>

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
      <p>O Fachina salva o progresso no aparelho e não o sincroniza entre iPhones.</p>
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
      <p>
        Fachina analyzes photos on your iPhone. In versions that display place names, opening the details of a
        photo with a location may send its rounded coordinates to Apple to look up the place name. The photo
        itself is not sent. Learn more in the <a href={href('/privacidade/#en')}>privacy policy</a>.
      </p>

      <h2>Does my data go to advertisers?</h2>
      <p>
        Fachina never sends photos, videos, filenames, locations or library details to advertisers.
        Starting in version 1.2.2, iOS can attribute an install to a campaign without identifying you.
        Sharing usage and subscription milestones is optional. Direct measurement with Meta and TikTok,
        including device identifiers, requires a separate choice and iOS tracking permission.
        You can turn it off in Settings › Privacy Policy in the app.
      </p>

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
      <p>Fachina saves progress on your device and does not sync it between iPhones.</p>
    </>
  ),
})
