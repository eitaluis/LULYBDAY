# Lully Bday

Convite estático, com imagens incorporadas e integração opcional de RSVP.

## Publicar
Em Settings > Pages, selecione Deploy from a branch, main e /(root). Salve.
URL esperada: https://eitaluis.github.io/LULYBDAY/

## Configurar confirmações compartilhadas
1. Crie um projeto Supabase.
2. No SQL Editor, execute `supabase/rsvp.sql`.
3. Preencha `rsvp-config.js` com Project URL e a chave publishable/anon. Nunca use chaves secretas.
4. Abra o site em dois navegadores e teste uma confirmação. A lista é atualizada a cada 30 segundos.
5. O organizador consulta nomes completos na tabela lully_guests. Os visitantes recebem somente primeiro nome e inicial do último sobrenome.
6. Apague registros de teste no painel. Para uso público, considere limitação de requisições e CAPTCHA para reduzir spam; não há autenticação de identidade.

Sem configuração, o convite orienta a confirmar pelo WhatsApp, sem simular confirmação online.
A playlist é externa, no Spotify; calendário e mapa continuam locais ao visitante. 
A página usa noindex, mas continua pública e acessível a quem tiver o endereço.
