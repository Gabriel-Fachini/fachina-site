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
        <p>Sem cadastro nem anúncios no app. A medição direta de campanhas é opcional.</p>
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

      <h2>Como medimos campanhas</h2>
      <p>
        A partir da versão 1.2.2, o Fachina usa a atribuição da Apple. O iOS pode informar à rede de anúncios
        responsável, como Meta ou TikTok, que uma campanha gerou uma instalação. O relatório chega com atraso
        e não identifica você nem seu aparelho. Usamos esses resultados para comparar campanhas.
        A permissão de acesso às fotos não autoriza o rastreamento.
      </p>
      <p>
        <strong>Ajudar a medir campanhas</strong> vem desligado. Se você ativar essa opção, o iOS pode incluir
        um código que representa a etapa alcançada, como terminar a introdução, fazer a primeira limpeza,
        ver a oferta Pro, começar o teste grátis ou assinar o plano mensal ou anual. A Apple limita os detalhes
        conforme o número de instalações. O relatório não inclui preço, identificador de compra, fotos,
        vídeos, nomes de arquivos, localizações, conteúdo reconhecido nem outros dados da biblioteca.
      </p>
      <p>
        Essa escolha é independente do acesso a Fotos e das notificações. Você pode mudá-la em
        Ajustes › Política de privacidade no app. Ao desativar, o Fachina para de atualizar as etapas e apaga do aparelho
        os registros de compra usados para evitar contagem dupla. O iOS ainda pode concluir relatórios
        iniciados antes da mudança. Todas as funções do app continuam disponíveis nas mesmas condições.
      </p>

      <h2>Medição direta com a Meta e o TikTok</h2>
      <p>
        Em instalações elegíveis, ao ativar a medição de campanhas, você pode escolher também
        <strong> Medir diretamente com Meta e TikTok</strong>. Essa segunda opção começa desligada.
        Somente se você a ativar e permitir o rastreamento no iOS, os SDKs dessas empresas podem associar sua
        atividade no Fachina a anúncios exibidos fora do app para medir instalações e melhorar campanhas.
        Recusar não muda o acesso às fotos, à limpeza ou ao Pro.
      </p>
      <p>
        Os eventos podem incluir a primeira abertura, a conclusão da introdução, a primeira limpeza, a
        visualização da oferta Pro, o início do teste e a primeira cobrança, com plano, valor e moeda.
        As plataformas recebem o IP da conexão e dados técnicos como versão do app, modelo do aparelho,
        sistema e idioma. A Meta recebe um identificador do SDK e pode receber um identificador do fornecedor.
        O TikTok recebe um identificador do SDK e o identificador de publicidade autorizado pelo iOS.
        Nenhum desses eventos contém fotos, vídeos, capturas de tela, nomes de arquivos, locais das fotos,
        conteúdo reconhecido, identificadores de transação ou dados de cartão.
      </p>
      <p>
        Você pode desligar a medição direta na política de privacidade do app ou retirar a permissão em
        Ajustes › Privacidade e Segurança › Rastreamento no iPhone. Isso interrompe novos envios de eventos.
        Dados já enviados podem ser processados fora do seu país e ficam sujeitos aos prazos de retenção e
        controles da <a href="https://www.facebook.com/privacy/policy/">Meta</a> e do
        <a href="https://www.tiktok.com/legal/page/row/privacy-policy/pt-BR"> TikTok</a>.
        Para pedir acesso, correção ou exclusão, use o <a href={href('/suporte/')}>suporte</a>.
      </p>

      <h2>Medição do site</h2>
      <p>
        A landing page usa o Google Analytics para medir visitas, origem de campanha e cliques para a
        App Store. A medição começa automaticamente quando você abre a página e pode usar cookies.
        Você pode desativar a coleta neste navegador pelo botão Medição do site, no rodapé da landing page.
        Essa medição se aplica apenas ao site.
      </p>

      <h2 id="exclusao">Como apagar os dados</h2>
      <p>
        Seu progresso, decisões e índice visual ficam no iPhone. Os controles locais de atribuição evitam
        contar duas vezes a mesma etapa ou compra. A medição de instalação dura até 35 dias. Na próxima
        abertura após esse prazo, o app remove os registros de compra usados para essa medição.
        Apague o app nos Ajustes do iPhone para remover seus dados locais. Isso não apaga fotos nem cancela
        a assinatura. Não há conta ou perfil do Fachina em um servidor. Não conseguimos localizar uma
        pessoa nos relatórios agregados. Para falar sobre seus dados, use o <a href={href('/suporte/')}>suporte</a>.
      </p>

      <h2>Assinaturas</h2>
      <p>
        A Apple processa os pagamentos. O app verifica no aparelho a situação do Pro, o plano, as ofertas,
        o valor e a moeda da transação. A Apple não compartilha seu cartão com o Fachina.
      </p>

      <h2>Notificações</h2>
      <p>O lembrete diário é uma notificação local, agendada no próprio aparelho, e pode ser desligado a qualquer momento.</p>

      <h2>Permissões</h2>
      <p>Se você revogar o acesso às fotos nos Ajustes do iOS, o app perde o acesso na hora.</p>

      <h2>Mudanças nesta política</h2>
      <p>Se esta política mudar, a data no topo da página será atualizada.</p>

      <h2>Contato</h2>
      <p>
        Tire dúvidas ou faça um pedido sobre seus dados pela página de <a href={href('/suporte/')}>suporte</a>.
      </p>
    </>
  ),
  english: (
    <>
      <h1>Privacy Policy</h1>
      <p className="legal__meta">Updated {site.privacyUpdatedAtEn}</p>

      <div className="legal__card">
        <p><strong>Fachina analyzes your photos on your iPhone.</strong></p>
        <p>No account or in-app ads. Direct campaign measurement is optional.</p>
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

      <h2>How we measure campaigns</h2>
      <p>
        Starting in version 1.2.2, Fachina uses Apple’s ad attribution. iOS may tell the advertising network
        responsible for an install, such as Meta or TikTok, which campaign led to it. The delayed report does
        not identify you or your device. We use these results to compare campaigns. Access to Photos does
        not give permission to track you.
      </p>
      <p>
        <strong>Help measure campaigns</strong> is off by default. If you turn it on, iOS may include a code
        indicating a milestone such as finishing setup, completing a first cleanup, viewing the Pro offer,
        starting a free trial or subscribing monthly or yearly. Apple limits the detail based on the number
        of installs. Reports never include prices, transaction IDs, photos, videos, filenames, locations,
        recognized content or other library details.
      </p>
      <p>
        This choice is separate from Photos and notification permissions. Change it under Settings › Privacy Policy
        in the app. If you turn it off, Fachina stops sending milestone updates to iOS and removes local
        purchase records used to prevent double counting. iOS may finish reports already in progress.
        Your choice does not affect access to any feature.
      </p>

      <h2>Direct measurement with Meta and TikTok</h2>
      <p>
        On eligible installs, after turning on campaign measurement, you can also choose
        <strong> Measure directly with Meta and TikTok</strong>. This second setting is off by default.
        Only if you turn it on and allow tracking in iOS can these companies’ SDKs match actions in
        Fachina to ads shown outside the app to measure installs and improve campaigns. Declining
        does not affect photo access, cleanup or Pro.
      </p>
      <p>
        Events can include first open, finishing setup, first cleanup, viewing the Pro offer, starting a trial
        and the first payment with its plan, amount and currency. The platforms receive the IP address of
        the connection and technical details such as app version, device model, operating system and language.
        Meta receives an SDK identifier and may receive a vendor identifier. TikTok receives an SDK identifier
        and the advertising identifier allowed by iOS. These events never contain photos, videos, screenshots,
        filenames, photo locations, recognized content, transaction IDs or card details.
      </p>
      <p>
        Turn off direct measurement in the in-app privacy policy or revoke permission in iPhone Settings ›
        Privacy &amp; Security › Tracking. This stops new events. Data already sent may be processed abroad and
        is subject to the retention policies and controls of <a href="https://www.facebook.com/privacy/policy/">Meta</a>
        {' '}and <a href="https://www.tiktok.com/legal/page/row/privacy-policy/en">TikTok</a>.
        For access, correction or deletion requests, contact <a href={href('/suporte/#en')}>support</a>.
      </p>

      <h2>Website analytics</h2>
      <p>
        The landing page uses Google Analytics to measure visits, campaign sources, and clicks to the
        App Store. Measurement starts automatically when you open the page and may use cookies.
        You can turn off collection in this browser using the Site analytics button in the landing page footer.
        This measurement applies only to the website.
      </p>

      <h2 id="deletion">How to delete your data</h2>
      <p>
        Your progress, decisions and visual index stay on your iPhone. Local records prevent duplicate
        counts of milestones and purchases. Install measurement lasts up to 35 days. The next time you open
        the app after that period, it removes the purchase records used for measurement. Delete the app
        in iPhone Settings to remove its local data. This does not delete photos or cancel a subscription.
        Fachina has no account or server profile for you. We cannot locate an individual in aggregate reports.
        For data requests, contact <a href={href('/suporte/#en')}>support</a>.
      </p>

      <h2>Subscriptions</h2>
      <p>
        Apple processes payments. The app checks your Pro status, plan, offers, transaction amount and currency
        on your device. Apple does not share your card details with Fachina.
      </p>

      <h2>Notifications</h2>
      <p>The daily reminder is a local notification scheduled on the device and can be turned off at any time.</p>

      <h2>Permissions</h2>
      <p>If you revoke photo access in iOS Settings, the app loses access immediately.</p>

      <h2>Changes to this policy</h2>
      <p>If this policy changes, the date at the top of this section will be updated.</p>

      <h2>Contact</h2>
      <p>
        For privacy questions or data requests, see the <a href={href('/suporte/#en')}>support</a> page.
      </p>
    </>
  ),
})
