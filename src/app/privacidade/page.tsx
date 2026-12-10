import { Intro } from '@/components/ui'
import { PageEvents } from '@/components/telemetry'
import { metadata as createMetadata } from '@/lib/seo'

const description = 'Política de privacidade do site Stein Technology, com as informações exigidas pela LGPD.'
export const metadata = { ...createMetadata('Privacidade', description, '/privacidade'), robots: { index: false, follow: true } }

export default function Page() {
  return <><PageEvents path="/privacidade"/><Intro label="Privacidade" title="Política de privacidade." text="Como tratamos os dados pessoais de quem visita o site e envia uma solicitação, conforme a Lei Geral de Proteção de Dados (LGPD)."/>
    <section className="shell inner-content"><div className="reading">
      <h2>Quem é o responsável</h2><p>Os dados deste site são tratados por Denis Henrique Ferreira Stein, responsável pela Stein Technology, que está em fase de constituição como empresa. Contato para assuntos de privacidade: denisteinoficial@gmail.com.</p>
      <h2>Quais dados coletamos</h2><p>Ao enviar uma solicitação pelo formulário de contato, coletamos nome, empresa, e-mail e solução de interesse. WhatsApp, segmento, como conheceu a Stein Technology, principal dificuldade e website são opcionais. Pedimos que você não inclua dados sensíveis nem de terceiros.</p>
      <p>Ao navegar, o site registra apenas eventos de uso internos, como visualização de páginas, para entender o que é útil. Esses registros não são enviados a empresas de publicidade e não usamos rastreadores externos.</p>
      <h2>Para que usamos os dados</h2><p>Usamos os dados enviados para responder à sua solicitação e avaliar se podemos ajudar. Também usamos os parâmetros de campanha da URL, quando existirem, para saber como você chegou ao site.</p>
      <h2>Base legal</h2><p>O tratamento acontece com o seu consentimento, dado ao enviar o formulário. Você pode retirá-lo a qualquer momento, como explicado abaixo.</p>
      <h2>Com quem compartilhamos</h2><p>Não vendemos nem cedemos seus dados a terceiros. Quando o formulário estiver habilitado, o envio da solicitação usa o serviço de e-mail Resend como operador, somente para entregar a mensagem à equipe da Stein Technology.</p>
      <h2>Por quanto tempo guardamos</h2><p>Guardamos os dados pelo tempo necessário para responder à sua solicitação e, depois, eliminamos. Se você pedir a eliminação antes, seguimos o procedimento abaixo.</p>
      <h2>Seus direitos e como exercê-los</h2><p>Você pode pedir, a qualquer momento, a confirmação de que tratamos seus dados, o acesso a eles, a correção de informações incorretas, a eliminação, a revogação do consentimento e informações sobre o compartilhamento.</p>
      <p>Para isso, envie um e-mail para denisteinoficial@gmail.com com o assunto &ldquo;Privacidade&rdquo; e, se possível, o e-mail usado no formulário, para localizarmos seus dados. Respondemos em até 7 dias úteis para pedidos de revogação e eliminação, e em até 15 dias para os demais pedidos, conforme a LGPD.</p>
      <h2>Alterações</h2><p>Podemos atualizar esta política. A data da última revisão aparece abaixo.</p>
      <p>Última atualização: dezembro de 2026.</p>
    </div></section>
  </>
}
