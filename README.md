# Lully Bday

Convite: https://eitaluis.github.io/LULYBDAY/

## Ativar confirmações compartilhadas

1. Abra a planilha privada: https://docs.google.com/spreadsheets/d/1lf4twpY83A4jMQ9hrEv_DDofVvbxGoMs1ysF5mMnSAA/edit
2. Extensões > Apps Script. Substitua o código padrão pelo conteúdo de apps-script/Code.gs.
3. Salve. Implantar > Nova implantação > Aplicativo da Web.
4. Executar como: Eu. Quem pode acessar: Qualquer pessoa (inclusive sem conta Google). Autorize as permissões da própria planilha.
5. Copie a URL terminada em /exec e coloque em rsvp-config.js.
6. Teste em dois navegadores, apague registros de teste da planilha.

Não torne a planilha pública. O endpoint devolve somente os nomes abreviados e aceita confirmações anônimas; não há autenticação de identidade nem proteção robusta contra spam. Sem endpoint configurado, permanece o WhatsApp como alternativa, sem simular confirmação online.
