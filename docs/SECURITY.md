# Segurança e privacidade

O endpoint exige origem esperada e JSON, limita o corpo a 8 KiB, valida os campos no servidor e usa honeypot. Há limitação por instância de 30 tentativas por minuto quando habilitado. Antes de receber tráfego real, aplicar limitação no perímetro ou proteção equivalente aprovada, pois este limite não é compartilhado entre instâncias.

Env vars privadas ficam no runtime Node.js. O webhook usa HTTPS sem redirecionamentos e o servidor grava somente o código de falha. A renderização React escapa conteúdo e os cabeçalhos mitigam framing e restringem formulários. A CSP inicial cobre framing, base URI e objetos, com revisão adicional de CSP prevista na publicação.

A finalidade de coleta é qualificação e retorno comercial. Confirmar responsável, canal de direitos, retenção, base legal e operadores com a revisão jurídica. A minuta de privacidade serve para revisão.

## Política de conteúdo e indexação

O proxy gera um nonce por resposta HTML e o fornece ao Next.js e ao JSON-LD da capa, dos produtos e da consultoria. As páginas usam renderização dinâmica. Não reutilizar o HTML entre requisições. Os estilos em linha continuam autorizados para compatibilidade visual. A restrição de scripts se aplica à produção e ao preview. O desenvolvimento permite a avaliação exigida pelo servidor local.

Conferir a navegação, os formulários fictícios, o vídeo e as imagens no preview. O teste de captação habilitada exige uma instância local separada com destino fictício e envio interceptado. A limitação por instância permanece e não substitui o controle de abuso no perímetro.

O domínio canônico em produção Netlify ou Vercel é elegível para indexação, exceto quando SITE_INDEXABLE está definido com valor diferente de true ou SITE_URL aponta para outro domínio. Previews, aliases, ambientes locais e a minuta de privacidade permanecem com noindex. Nenhuma configuração de ambiente é alterada pela PR.

A vitrine de exemplo só carrega após interação. O proxy permite frames da origem HTTPS específica da vitrine para compatibilidade com a navegação interna. O iframe não recebe acesso à origem do portal nem autorização para navegar na janela principal. A abertura em outra aba e a saída para o WhatsApp são ações do visitante. O operador da vitrine pode alterar o conteúdo. Conferir a experiência antes de cada campanha.

O formulário alternativo monta texto localmente. Ao abrir o WhatsApp, o visitante transfere a mensagem ao serviço externo como parâmetro de URL. Não solicitar informações sensíveis, dados de terceiros ou credenciais. A telemetria local recebe apenas a categoria de interesse. Não registrar a URL da mensagem em ferramentas de análise.
