/* Cafezeira Tizen v0.32.0
   v0.32.0: POPUP ATUALIZAR nao sai do app. Modal de verdade: foco
   preso (render atras nao rouba), OK so age no botao do popup,
   Voltar so fecha o popup (nunca arma saida), preventDefault antes
   de qualquer acao e feedback 'Baixando...' DENTRO do popup com
   botoes travados (antes baixava em silencio atras do modal e
   apertar de novo/Voltar saia). OTA puro, sem CMD.
   v0.31.0:   v0.31.0: Racionais 'To Ouvindo Alguem Me Chamar' pulava sem tocar.
   MP4 PROGRESSIVO (itag18, nao fragmentado) primeiro - o AAC
   adaptativo vem fragmentado (DASH/moof) e a TV 2017 nao toca no
   <audio> comum. Rotacao de candidatos: falhou 2 formatos de um
   video, tenta OUTRO upload da mesma musica antes de pular a faixa.
   Prazos maiores: resolver 45s, sem dado 15s, buffer 30s, ate 6
   tentativas - nao pula rapido. OTA puro, sem pacote/icone.
   v0.30.0:    v0.30.0: ICONE da barra da TV = foto do Spotify enviada pelo
   Uriel (logo verde no preto), 512x423 contido sem esticar em
   fundo preto. Icone so troca instalando o pacote completo pelo
   CMD uma vez (auto-update nao troca icone/config).
   v0.29.0: capa do Spotify = foto enviada pelo Uriel (logo verde no
   preto) nos cartoes/conectar/extensao e em item Spotify sem capa.
   NENHUMA musica fica sem tocar parada: resolver com prazo, erro/
   som vazio troca de fonte rapido e, se a faixa nao tocar, PULA
   sozinha p/ proxima nao quebrada (sem loop), tudo no Registro.
   v0.28.0: SOM na TV real - erro do <audio> agora troca de fonte na
   hora (antes matava o watchdog e ficava mudo), log com codigo exato
   do erro, proxy local primeiro e googlevideo direto fora (URL presa
   ao IP de quem resolveu = 403 na TV). PERFIL PUBLICO Spotify: link
   do perfil puxa TODAS as playlists publicas sozinho, sem Premium
   (token anonimo da pagina embed publica + /users/{id}/playlists).
   v0.27.0: SOM - fontes testadas de verdade em 2026-12-23: as 3
   Piped antigas estavam MORTAS (521/410/SSL) e a busca tentava uma
   por uma com timeout de 20s = minutos de silencio. Agora CORRIDA
   paralela entre muitas fontes (Invidious viva primeiro, Piped viva,
   Innertube direto da TV, lista dinamica), timeout curto, host morto
   fica de castigo 10min, AAC/m4a ONLY (Opus nunca), Canvas so liga
   DEPOIS do audio avancar (video+audio juntos travavam a TV 2017),
   watchdog 3s troca de fonte excluindo a que falhou e pula p/ proxima
   se nada tocar - nunca som vazio parado. Playlists: contador real
   (X de Y), erro Spotify exato no Registro, playlist YouTube mostra
   parcial honesto (instancia corta em ~200) e tenta Innertube c/
   continuacao p/ puxar 2000+ inteira.
   v0.26.0: igual as fotos do Spotify que o Uriel mandou: Sua
   Biblioteca a esquerda (+ Criar, Playlists/Artistas/Albuns,
   Recentes, curtidas/playlists/artistas/albuns), centro com
   Tudo/Musicas/Podcasts/Audiolivros, grade rapida, 'Suas musicas
   estao com saudade', 'Albuns com as musicas que voce adora' e
   Recentes; painel da DIREITA Tocando agora com capa grande,
   Previa da letra (roxo), Videoclipes relacionados e Sobre o
   artista. Tocando agora: ferramentas Tocando agora/Letras/Fila/
   Connect; letra em tela roxa grande, Fila com Tocando agora +
   Proximas, Connect honesto (esta TV + espelhar celular/PC pelo
   equivalente; nao e Connect oficial, TV nao vira dispositivo).
   v0.25.0: PACOTE COMPLETO (.wgt) com tudo dentro p/ instalar pelo
   CMD uma vez: bootloader corrigido (BASE = versao do pacote; OTA
   velho guardado na TV nao ganha mais do pacote novo instalado),
   conferencia de hash reforcada (aceita o arquivo com/sem BOM e
   com quebra de linha CRLF/LF, registra o hash recebido no log se
   recusar) e link de download do pacote sempre no update.json
   (requiresWgt + wgtUrl) e na tela de atualizacao.
   v0.24.0: parede preta da esquerda preenchida (tocando agora,
   atalhos, status e ultimos registros na coluna da biblioteca);
   log monitorado: erro global registrado e recuperacao automatica
   (atualizacao tenta de novo sozinha, som troca de fonte); popup
   de atualizacao no CENTRO bem gigante com IMPORTANTE VERMELHO e
   emoji de aviso, com estilo inline p/ nao cair no banner de baixo
   nem com CSS velho; erro 'atualizacao nao aplicada' corrigido:
   baixa com retry + anti-cache, normaliza quebra de linha no hash
   e tenta o espelho raw do GitHub se o Pages estiver atrasado.
   v0.23.0: perfil do artista a partir do Tocando agora: OK na capa,
   no nome da musica/artista ou em 'Ver artista' abre a pagina do
   artista com foto, musicas (mais ouvidas) e albuns/singles; tocar
   tudo e seguir artista. Spotify pela API quando liberada (acha o
   artista pelo nome se a faixa veio do YouTube); sem Premium/API,
   perfil pelo YouTube (musicas + albuns/coletaneas), sem parar a
   musica que esta tocando. Voltar retorna ao Tocando agora.
   Configuracoes: Verificar atualizacao e o PRIMEIRO item; qualidade
   do audio gira de verdade (Maxima/320/256/192/160/128, teto vale na
   escolha da fonte AAC); Canvas LIGADO por padrao (Sempre); foco nao
   joga pra cima ao mexer nas opcoes (fica onde estava); amarelo com
   letra preta. YouTube: playlists salvas + populares atualizam
   sozinhas ao abrir (sem login Google nesta TV - ver Configuracoes).
   v0.22.0: aviso de atualizacao vira POPUP GIGANTE no MEIO da tela
   (fundo escurecido, 'IMPORTANTE! Atualize pra nao perder...',
   botao Atualizar enorme ja focado - OK direto; Depois/Voltar
   fecha; foco preso no popup, nao escapa pra tela atras).
   v0.21.0: foco CENTRALIZADO na tela ao subir/descer (item focado
   fica no meio, nao some na borda); Inicio: Musicas em alta e
   Artistas populares em cima, Navegar por genero embaixo, sem
   'Comece por aqui'; setup inicial tipo JOTV (conectar -> visual/
   som -> extensoes -> abrir) antes de entrar, uma vez; banner de
   atualizacao ja nasce com foco no botao Atualizar (OK direto);
   SOM VAZIO corrigido: Opus/WebM (192k) que a TV 2017 diz tocar
   mas sai mudo nao e mais escolhido - prefere AAC/m4a sempre, e
   se o audio nao avancar em 4s troca sozinho p/ outra fonte.
   v0.20.0:
   v0.20.0: Spotify puxa TUDO sozinho no login/sync: playlists (ate
   1000), curtidas (ate 10000, paginando), albuns salvos, artistas
   seguidos (cursor, todos) e top artistas/faixas; prateleiras ganham
   "Ver tudo (N)" (antes so 12 cartoes apareciam e parecia que nao
   puxou). Playlist do Spotify abre com TODAS as faixas (sem teto de
   300). YouTube: playlist COMPLETA paginando Piped (/nextpage) e
   Invidious (continuation) ate acabar - 3000+ nao para mais em 200;
   guarda compacto na TV e lista grande renderiza em blocos de 250
   (fila com todas). Honesto: se a API do Spotify bloquear sem
   Premium do dono (403), privada/curtida nao vem - o Registro diz.
   v0.19.0: login puxa playlists automaticamente (Spotify via API quando
   liberada + publicas salvas + YouTube salvas/populares, tudo junto no
   Inicio/Biblioteca); capa/hero fundo preto OLED (#000), imagem contida
   sem esticar (object-fit:contain). Cartoes Smart Hub: preview.json com
   PNG 640x360 preto OLED (SVG nao aparece na TV 2017) - exige instalar
   o .wgt v0.19.0 uma vez (config/icone nao mudam por auto-update).
   v0.18.0: qualidade MAXIMA sempre (procura a melhor fonte entre os
   candidatos/instancias, inclui Opus se a TV tocar; 320 kbps so quando
   a fonte entrega - YouTube costuma entregar ~128-160). YouTube vira o
   RECOMENDADO (sem login/Premium). Playlists do YouTube aparecem no
   Inicio/Biblioteca/lateral (suas por QR/link + populares) ao lado das
   do Spotify. Cartoes Smart Hub: conteudo atualiza pelo preview.json
   remoto sem CMD; so o pacote instalado antigo (sem use.preview) pede
   uma instalacao do .wgt uma vez.
   v0.17.0: voltar duas vezes para sair (primeiro clique avisa
   "Clique mais uma vez para sair", segundo em 2,5s sai; qualquer
   outra tecla cancela). Inicio igual a foto Spotify TV (J. Cole):
   hero da playlist com capa grande de fundo a direita, grade
   rapida 4x2 (miniatura + nome) e prateleira "Jump back in -
   Voltar a ouvir". Cartoes Smart Hub (preview.json) atualizados:
   4 cartoes com imagem propria, is_playable em todos e clique no
   cartao abre a tela certa (eden_resume/action_data tratado).
   v0.16.0: interface menor e mais facil de enxergar/mexer (referencia
   Spotify TV pesquisada: navegacao espacial por geometria, so itens
   acionaveis, limites sem wrap e foco que nao some). Densidade compacta
   (biblioteca estreita, capas menores, mais itens na tela), foco sem
   zoom que corta nas bordas, memoria de foco apos re-render assincrono,
   rolagem que sempre mostra o item focado inteiro e nao rola a pagina
   ao focar abas/miniplayer/banner fixos.
   v0.15.0: referencia Spotify TV: topo Inicio/Buscar/Biblioteca,
   hero grande, grade de descoberta, browse colorido por genero e
   letra grande padrao no Tocando agora.
   v0.14.0: interface pensada pra TV/controle, nao PC: alvos
   grandes, foco branco bem visivel e navegacao pelas setas.
   v0.13.0: interface igual Spotify: Sua Biblioteca a esquerda com
   playlists, coluna principal com Musicas em alta, Artistas
   populares e Paradas (Top Brasil numerado), dados do YouTube sem
   login quando nao ha API do Spotify.
   v0.12.0: interface refeita (tela inicial bonita, cartoes sem
   sobreposicao e sem icone quebrado), Registro (log) visivel do que
   acontece (abertura, login/QR, sincronizacao, atualizacao, play e
   erros, sem senha/token), avancar/voltar 10s nos botoes do player
   e nas teclas FF/RW do controle, com aviso na tela.
   v0.11.0: login dentro do app da TV direto por QR (cartao Conectar
   Spotify abre o QR na hora, sem tela intermediaria); extensao Melzo
   equivalente (Spotify + YouTube, alta qualidade ate 320 kbps e
   downloads) reunindo biblioteca, equivalente e baixar.
   v0.10.0: Spotify so p/ puxar playlists, sem Premium: playlist publica
   entra por QR no celular (cola os links) ou link na TV; titulo/capa via
   oEmbed oficial e faixas via JSON publico da pagina embed (ate ~100),
   tocando pelo equivalente no YouTube. Playlist ja salva no cache abre
   pelo embed mesmo com a API bloqueada. Ser dono do app nao da Premium
   gratis: privada/curtidas seguem exigindo API liberada (Premium dono). - inspirado no Revera, autoria cafezl.
   v0.9.0: auditoria completa vs Revera/Spotify: video de fundo as vezes
   (canvas do clipe, mudo, atras do player), capa grande desfocada no
   fundo, letra com busca reserva, avancar/voltar 10s, volume, fila
   editavel, playlists locais (+ enviar ao Spotify), seguir artista,
   pre-carregar a proxima, historico de busca e compartilhar por QR.
   v0.8.0: abre direto nas musicas (Spotify conectado = biblioteca na
   frente, igual ao Revera; sem conectar = tela inicial Conectar Spotify
   ou Usar YouTube), sem anuncio (so audio equivalente), ate 320 kbps,
   tema Natal padrao, Configuracoes faceis logo no comeco. Sem conectar
   ao Revera por enquanto. Codigo segue publico porque o auto-update usa
   o GitHub Pages publico; fechar quebraria a atualizacao sozinha.
   ES5 puro p/ Chromium M47 (Samsung MU6100 2017, Tizen 3.0).
   Extensoes: Spotify (OAuth no celular, biblioteca/playlists), equivalente
   YouTube/YT Music sem DRM (Piped/Invidious), Radio Browser, LRCLIB.
   Login Spotify so por QR: a TV busca o Client ID do projeto em
   spotify-config.json (Pages); se ainda nao houver, o QR abre connect.html
   no celular, onde o Client ID e colado uma vez e devolvido a TV junto do
   codigo OAuth PKCE. Nada e digitado na TV. Temas Cafezeira/Cafezitos,
   extensao SnapTube (baixar equivalente) e audio ate 320 kbps.
   v0.7.3: Client ID publico no Pages; se a API bloquear sem Premium do
   dono do app (403), avisa e usa YouTube/radio/cache sem API. Auto-
   atualizacao por update.json no Pages: aviso + botao Atualizar baixa
   JS/CSS novos, valida e aplica sozinho ao reiniciar o app.
   v0.7.4: canal de pareamento refeito. O ntfy.sh passou a bloquear
   publicacao vinda de outros sites (403/CORS, dez/2026), entao o celular
   publica em relays ntfy alternativos + MQTT retido, e a TV escuta todos. */
(function () {
  'use strict';
  var audio = document.getElementById('audio');
  var page = document.getElementById('page');
  var tabsEl = document.getElementById('tabs');
  var TABS = [
    { id: 'home', label: 'Início' },
    { id: 'search', label: 'Buscar' },
    { id: 'library', label: 'Biblioteca' },
    { id: 'ext', label: 'Extensões' },
    { id: 'now', label: 'Tocando agora' },
    { id: 'settings', label: 'Configurações' }
  ];
  var tab = 'home', fromTab = 'home', backFn = null;
  var queue = [], qIdx = -1, current = null, playing = false, resolving = false;
  var panelMode = 'lyrics', lyricsText = '', lyricsLines = [], sleepMin = 0, sleepTimer = null;
  var shuffle = false, repeatMode = 0, syncTimer = null, followTimer = null, followLastId = '', syncRunning = false;
  var searchText = '', searchResults = [], searchMode = 'music', homeCache = null;
  var extView = 'store', extQuery = '', inputText = '', inputAct = '', extMsg = '';
  var ytHomeCache = null, ytHomeLoading = false, discoveryCache = null, discoveryLoading = false;
  var lists = {}, pollTimer = null, pairSockets = [];
  var artistProfile = null;
  var APP_VERSION = '0.32.0';
  /* Capa do Spotify: foto EXATA enviada pelo Uriel em 2026-12-23,
     embutida (base64) p/ ir no auto-update e no pacote, sem depender
     de hospedar binario. Fundo preto, contida, sem esticar. */
  var SPOTIFY_COVER = 'data:image/jpeg;base64,' +
    '/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAYGBgYHBgcICAcKCwoLCg8ODAwODxYQERAREBYiFRkVFRkVIh4kHhweJB42KiYmKjY+' +
    'NDI0PkxERExfWl98fKcBBgYGBgcGBwgIBwoLCgsKDw4MDA4PFhAREBEQFiIVGRUVGRUiHiQeHB4kHjYqJiYqNj40MjQ+TERETF9a' +
    'X3x8p//CABEIAtAE1QMBIgACEQEDEQH/xAAxAAEAAwEBAQAAAAAAAAAAAAAABAUGAQMCAQEAAwEBAAAAAAAAAAAAAAAAAgMEAQX/' +
    '2gAMAwEAAhADEAAAAsoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    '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' +
    'AAAAAAAAAB9aDPfUatchzKPKDkQAAAAAAAAABx3mc9IF3o8FmoAAAAAAAAADumzH1GrVsohnsK3vLNYdkAAAAAAAAAAAAAAAAAAA' +
    'A7wWtlmUM+t7kkatLUQEruCd4AAAAAAAAAAAAAAAAAAAAAAAH3f57sateprinzOiNYAAAAAAAAjdl7UHjHu9FwnpAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAS4jnNLMx82vFo0CdXk6OQAAAHDp4d77/FVVz1WdT8rdwdmA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB308nOWUyh7GrSe2Vcq1bKEdX8Zc7oYtQ7' +
    'ZKjfPZXcHZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/EAAL/2gAMAwEAAgAD' +
    'AAAAIQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACDDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOiwAE0UIegAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAIkwwwwwwww4jAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANDYgwwwwwwwww8Hw' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANC4wwwwwwwwwwwwxKAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAwwwywjwwwwwww/yAAAADDDAAAAAAAAAAAAAAAAAAAABECQNOmcoAAAAAAA' +
    'AAAAAAAAAAAAAAAAEAQy8pPzH/ToLRiQwwlwABDoo8BOAAAAAAAAAAAAAAFO1KKyQX8oo3wAAAAAAAAAAAAAAAAAAAAAAALIwwzN' +
    'tu++fvXICwAw6AALwh0DSgrDADDCAAABDDAANIirCEu/Cxg0yAACBBDAAAAAAAAAAAAAAAAAEQw0ogQwwgg8gAM6CwwyAOgxSMMl' +
    'oM70419jIisk42wQAczedfgUQg56AIRVlUwAAAAAAAAAAAAAAAGwwwwAYXbTIAgwkoQQ1SAOyQMAUvAAwCig4RaACCCoLyADQKA9' +
    'wgDSg4Kixsa1QAAAAAAAAAAAAAAADwwwVeAYhzeufeAgww16AEDxww05SAiwHCANA64LDA4quqFKA/A0aLw0Xg4ffAAAAAAAAAAA' +
    'AAAAAAJQww0Awjzwg8oynQAwx6AAEILUwloAlgAIA/gugAFAiqqqFKA/IwqGQM4Q5wAAAAAAAAAAAAAAAAAACwwwz2MUPEwDCEcA' +
    'wwxQAJ7GxPIESw2RJwhFAxjPGRwi0pGKA/AwqEJFaHoAAAAAAAAAAAAAAAAAAAKigwyAIE0gDohJwwww6AAAygwEAzKA2E0wwvLA' +
    '40g21EEwrKA/AwqAAwx7wAAAAAAAAAAAAAAAAAAAEDwwwwwwwwww9ZQww1YAAEObiw2VwAj6CwnAGVDhy/gEhysgB3Ew6KiqxCAA' +
    'AAAAAAAAAAAAAAAAAAACgAwwwwwwwwwwwwxVoAAAAAMMAAAAvIMAAAAAMIAAAAEMAAAAAAFCABxCAAAAAAAAAAAAAAAAAAAAAEFC' +
    'wwwwwwwwwwwwuoAAAAAAAAAAOAvAAAAAAAAAAAAAAAAAAAAADAAsIAAAAAAAAAAAAAAAAAAAAAAAEEiQwwwwwwwwwCAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALiywwwwxxQHKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEH6sMYc+8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA' +
    'AAAAAAAAAAAAAAAP/8QAAv/aAAwDAQACAAMAAAAQ888888888888888888888888888888888888888888888888888888888888' +
    '8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888' +
    '8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888' +
    '8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888' +
    '8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888' +
    '8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888' +
    '8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888' +
    '8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888' +
    '8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888' +
    '8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888484888888' +
    '888888888888888888888888888888888888888888888888888888888888888888OTdzzSCEx8888888888888888888888888' +
    '8888888888888888888888888888888888888888884ugDDDDDDDC28888888888888888888888888888888888888888888888' +
    '8888888888888888888c3jDDDDDDDDDTUE88888888888888888888888888888888888888888888888888888888888888cpjD' +
    'DDDDDDDDDDD088888888888888888888888888888888888888888888888888888888888888RADDDHHOODDDDDDTK0888804w8' +
    '88888888888888888888zb0c6X08888888888888888888888884IDOlmO/8v9R8MJDDHk884cgDCXs888888888888888s78CBQ' +
    'qajjO8888888888888888888888887KDd8V83286E08MmLDG88MrELLLaQw84w88884ww88crf4slg0iUby88888808888888888' +
    '8888888hDDABwjCDDzhDntICDb888DM8cFQJAzBTS0wtSzinVEjQhOIAnhBiB/8AOM0DAMfPPPPPPPPPPPPPPPMgww09WnPbszQC' +
    'wRQA0vPKaAEq3AAQhAAAlBSARzS53SxQLa1HABTCFNGSSH6hfPPPPPPPPPPPPPPPLAwwd/R6KS9MbCAAwwxvPPHwCwwXgQ4fNL1d' +
    'A3vBLA967/PK1PAU/BQ30AiLXnPPPPPPPPPPPPPPPPPgww8Qwzjw04ADWoQw1/PPPLDFSlIA6fPMl1g+/PBwSq//ADytTyALwgnO' +
    'gAjzzzzzzzzzzzzzzzzzzwoMMNVgqL/LOEwCAMMPPzyCTTRhJEIKvSjMUotfRwscAoLTCtTwALzwQYjtzzzzzzzzzzzzzzzzzzzz' +
    'eEMM8ZbNOWqR4wMMMPjzxYgNMKMEAJlBMPnQUNAEMxxFNAytTwALzzcsf3zzzzzzzzzzzzzzzzzzzzwUMMMMMMMMMNaUMMMBzzyz' +
    'Jk8sJQEOCUaKDxnYMNqLxaRdrqBznXyBklVzzzzzzzzzzzzzzzzzzzzzxAoMMMMMMMMMMMMMA1zzzzzyxzzwENYzzzzzzwzzzzzy' +
    'xzzzzzzziFMevzzzzzzzzzzzzzzzzzzzzzyysEMMMMMMMMMMMLjzzzzzzzzzzwiPrzzzzzzzzzzzzzzzzzzzzzTeyrzzzzzzzzzz' +
    'zzzzzzzzzzzzzzyUsMMMMMMMMMXBzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzySUgsMM' +
    'McwdxzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzyKrc3zCjzzzzzzzzzzzzzzzzzzz' +
    'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' +
    'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' +
    'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' +
    'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' +
    'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' +
    'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' +
    'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' +
    'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' +
    'zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz' +
    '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' +
    'rcv+D7g4Wl+Zfmd7Av8A6Br/AP/Z';

  var exitArmAt = 0;
  var UPDATE_URL = 'https://cafezl.github.io/cafezeira/update.json';
  var updateInfo = null, updateMsg = '', searchNotice = '', updateApplying = false;
  var GRAD = [['#a85a4e','#6b6a35'],['#8f4a4a','#4a5a61'],['#94456b','#5c5c5c'],['#6d4a7a','#4f423c'],
    ['#5e4a8f','#8f4a32'],['#4a558f','#8f6426'],['#3d6b8f','#8f7a26'],['#357a8f','#7a7a35'],
    ['#357a7a','#6b7a32'],['#357a6b','#5c7a3d'],['#4a7a4a','#8f5a4e']];

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return v === undefined ? null : false; } }
  /* Registro (log) visivel: o que esta acontecendo, sem segredo.
     Nunca grava senha, token, codigo de autorizacao nem Client ID. */
  function logList() { return store('cafezeira_log') || []; }
  function logTime(ts) { var d = new Date(ts); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ':' + ('0' + d.getSeconds()).slice(-2); }
  function logEvent(kind, msg) {
    try {
      var l = logList();
      l.unshift({ at: Date.now(), kind: kind, msg: String(msg || '').slice(0, 180) });
      store('cafezeira_log', l.slice(0, 80));
      var el = document.getElementById('log-live');
      if (el) el.innerHTML = logHtml(6);
      var w = document.querySelector('.pair-wait');
      if (w && (kind === 'login' || kind === 'erro')) w.textContent = msg;
    } catch (e) {}
  }
  function logHtml(max) {
    var l = logList(), h = '', i, n = Math.min(l.length, max || 40);
    if (!n) return '<div class="logrow"><span class="logt">--:--:--</span> Nada registrado ainda.</div>';
    for (i = 0; i < n; i++)
      h += '<div class="logrow log-' + esc(l[i].kind) + '"><span class="logt">' + logTime(l[i].at) + '</span>' +
        '<span class="logk">' + esc(l[i].kind) + '</span>' + esc(l[i].msg) + '</div>';
    return h;
  }
  function lastErrorLog() {
    var l = logList(), i;
    for (i = 0; i < l.length; i++) if (l[i].kind === 'erro') return l[i];
    return null;
  }
  window.addEventListener('error', function (e) {
    var m = (e && e.message) ? String(e.message).slice(0, 120) : 'erro desconhecido';
    if (m.indexOf('ResizeObserver') >= 0) return;
    logEvent('erro', 'Erro no app: ' + m + ' · seguindo sem travar');
  });
  function logPanelHtml() {
    return '<div class="logpanel"><div class="logpanel-t">Registro · o que está acontecendo</div>' +
      '<div id="log-live">' + logHtml(5) + '</div></div>';
  }
  function toast(msg, ms) {
    var el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.className = 'show';
    clearTimeout(el._t); el._t = setTimeout(function () { el.className = ''; }, ms || 1600);
  }
  function favs() { return store('cafezeira_favs') || []; }
  function recents() { return store('cafezeira_recents') || []; }
  function keyOf(it) { return it.spotifyId || it.videoId || it.url || it.name; }
  function isFav(it) { var f = favs(), i; for (i = 0; i < f.length; i++) if (keyOf(f[i]) === keyOf(it)) return true; return false; }
  function ext() { var e = store('cafezeira_ext') || {}; return { spotify: e.spotify !== false, yt: e.yt !== false, radio: e.radio !== false, lyrics: e.lyrics !== false, sync: e.sync !== false, follow: !!e.follow, automix: e.automix !== false, snaptube: e.snaptube !== false }; }
  function prefs() { var e = store('cafezeira_prefs') || {}; return { syncMin: e.syncMin == null ? 5 : e.syncMin, quality: [320,256,192,160,128].indexOf(e.quality) >= 0 ? e.quality : 320, accent: e.accent || 'rosa', theme: e.theme || 'natal', eco: !!e.eco, source: e.source || '', onboarded: !!e.onboarded, xmas: !!e.xmas, canvas: e.canvas || 'always', volume: e.volume == null ? 1 : e.volume, lyricBig: !!e.lyricBig }; }
  function setPref(k, v) { var e = prefs(); e[k] = v; store('cafezeira_prefs', e); }
  function setExt(k, v) { var e = ext(); e[k] = v; store('cafezeira_ext', e); homeCache = null; }
  function qualityLabel(q) { return q >= 320 ? 'Máxima ★ até 320 kbps' : 'Até ' + q + ' kbps'; }
  function seedGrad(name) {
    var h = 0, i; name = name || '?';
    for (i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) & 0x7fffffff;
    var g = GRAD[h % GRAD.length];
    return 'background:-webkit-linear-gradient(135deg,' + g[0] + ',' + g[1] + ');background:linear-gradient(135deg,' + g[0] + ',' + g[1] + ')';
  }
  function fmtDur(ms) { if (!ms) return ''; var s = Math.round(ms / 1000); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function norm(s) { return String(s || '').toLowerCase().replace(/\(.*?\)|\[.*?\]/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' '); }

  /* ---------- HTTP ---------- */
  function xhr2(method, url, headers, body, ok, fail) {
    var x = new XMLHttpRequest(); x.open(method, url, true); x.timeout = 20000;
    if (headers) for (var k in headers) if (headers.hasOwnProperty(k)) x.setRequestHeader(k, headers[k]);
    x.onreadystatechange = function () {
      if (x.readyState !== 4) return;
      var data = null; try { data = JSON.parse(x.responseText); } catch (e) {}
      if (x.status >= 200 && x.status < 300) ok(data, x.status, x.responseText);
      else fail(x.status, data, x.responseText);
    };
    x.ontimeout = function () { fail(0, null, ''); };
    x.onerror = function () { fail(0, null, ''); };
    x.send(body || null);
  }
  function xhr(url, ok, fail) { xhr2('GET', url, null, null, function (d) { ok(d); }, function () { fail(); }); }
  function xhrFast(url, ms, ok, fail) { var done=false; var t=setTimeout(function(){ if(!done){done=true; fail();} }, ms);
    xhr2('GET', url, null, null, function(d){ if(!done){done=true; clearTimeout(t); ok(d);} }, function(){ if(!done){done=true; clearTimeout(t); fail();} }); }
  function xhrT(method, url, headers, body, ms, ok, fail) {
    var done = false;
    var t = setTimeout(function () { if (!done) { done = true; fail(0, null, ''); } }, ms);
    xhr2(method, url, headers, body, function (d, st, tx) { if (!done) { done = true; clearTimeout(t); ok(d, st, tx); } },
      function (st, d, tx) { if (!done) { done = true; clearTimeout(t); fail(st, d, tx); } });
  }
  function form(obj) { var p = [], k; for (k in obj) if (obj.hasOwnProperty(k)) p.push(encodeURIComponent(k) + '=' + encodeURIComponent(obj[k])); return p.join('&'); }

  /* ---------- radio ---------- */
  var RB = 'https://de1.api.radio-browser.info/json/stations/search?hidebroken=true&order=clickcount&reverse=true&limit=24';
  function toStation(s) {
    return { name: (s.name || '').replace(/^\s+|\s+$/g, ''), url: s.url_resolved || s.url, img: s.favicon || '', kind: 'radio',
      sub: [s.country, (s.tags || '').split(',')[0]].join(' · ').replace(/^ · | · $/g, ''), bitrate: s.bitrate || 0 };
  }
  function fetchStations(qs, ok) {
    xhrFast(RB + qs, 6000, function (list) {
      var out = [], i;
      for (i = 0; i < list.length; i++) { var st = toStation(list[i]); if (st.url && st.url.indexOf('https://') === 0 && st.name) out.push(st); }
      ok(out);
    }, function () { ok([]); });
  }

  /* ---------- foco espacial (Spotify TV) ----------
     Navegacao por geometria, como no cliente de TV do Spotify: so itens
     acionaveis entram, a seta escolhe o vizinho mais alinhado naquela
     direcao, nas bordas o foco fica (sem wrap e sem sumir) e a rolagem
     sempre mostra o item focado inteiro. Re-render assincrono nao joga
     o foco de volta pro topo: a posicao e lembrada e restaurada. */
  var focused = null, lastFocusDesc = null, lastFocusRect = null;
  function descOf(el) {
    return el ? { act: el.getAttribute('data-act'), list: el.getAttribute('data-list'),
      idx: el.getAttribute('data-idx'), id: el.getAttribute('data-id'),
      k: el.getAttribute('data-k'), elId: el.id || '' } : null;
  }
  function inPage(el) { var n = el; while (n) { if (n === page) return true; n = n.parentNode; } return false; }
  function updatePopupOpen() {
    var el = document.getElementById('updatebanner');
    return !!(el && el.className !== 'hidden' && el.innerHTML);
  }
  function focList() {
    /* Popup de atualizacao aberto = modal: o foco fica preso nele. */
    var n = document.querySelectorAll(updatePopupOpen() ? '#updatebanner .foc' : '.foc'), out = [], i, r;
    for (i = 0; i < n.length; i++) {
      r = n[i].getBoundingClientRect();
      if (r.width > 0 && r.height > 0) out.push(n[i]);
    }
    return out;
  }
  function ensureVisible(el, center) {
    var row = el.parentNode;
    if (row && row.className === 'row') {
      var rr = row.getBoundingClientRect(), er = el.getBoundingClientRect();
      if (center) row.scrollLeft = Math.max(0, row.scrollLeft + (er.left + er.width / 2) - (rr.left + rr.width / 2));
      else if (er.right > rr.right - 24) row.scrollLeft += er.right - rr.right + 64;
      else if (er.left < rr.left + 24) row.scrollLeft = Math.max(0, row.scrollLeft - (rr.left - er.left + 64));
    }
    if (!inPage(el)) return; /* abas/miniplayer/banner sao fixos: nao rolar a pagina */
    if (center) {
      /* Foco no MEIO da tela ao subir/descer: rola ate o centro do
         item ficar no centro da TV (540), sem passar do fim. */
      var r0 = el.getBoundingClientRect();
      var maxScroll = Math.max(0, page.scrollHeight - page.clientHeight);
      var target = page.scrollTop + (r0.top + r0.height / 2) - 540;
      page.scrollTop = Math.max(0, Math.min(maxScroll, target));
      return;
    }
    for (var pass = 0; pass < 2; pass++) {
      var r = el.getBoundingClientRect();
      var mini = document.getElementById('miniplayer');
      var bottomLimit = (mini && mini.className !== 'hidden') ? 924 : 1012;
      if (r.top < 122) page.scrollTop = Math.max(0, page.scrollTop + r.top - 146);
      else if (r.bottom > bottomLimit) page.scrollTop += r.bottom - bottomLimit + 24;
      else break;
    }
  }
  function inUpdateBanner(el) { var n = el; while (n) { if (n.id === 'updatebanner') return true; n = n.parentNode; } return false; }
  function setFocus(el, center) {
    if (!el) return;
    /* Modal aberto: nenhum render da tela atras rouba o foco do popup
       (era assim que OK/Voltar agiam fora e saiam do app). */
    if (updatePopupOpen() && !inUpdateBanner(el)) return;
    if (focused && focused !== el) focused.className = focused.className.replace(/\s*focused/g, '');
    focused = el;
    if (el.className.indexOf('focused') < 0) el.className += ' focused';
    lastFocusDesc = descOf(el);
    try { var fr = el.getBoundingClientRect(); lastFocusRect = { x: fr.left + fr.width / 2, y: fr.top + fr.height / 2 }; } catch (e) {}
    ensureVisible(el, center);
  }
  function restoreFocus() {
    var list = focList(), i, d = lastFocusDesc;
    if (focused && list.indexOf(focused) >= 0) { ensureVisible(focused); return true; }
    if (d && d.act) {
      for (i = 0; i < list.length; i++) {
        var el = list[i];
        if (el.getAttribute('data-act') !== d.act) continue;
        if (d.list && el.getAttribute('data-list') !== d.list) continue;
        if (d.idx && el.getAttribute('data-idx') !== d.idx) continue;
        if (d.id && el.getAttribute('data-id') !== d.id) continue;
        if (d.k && el.getAttribute('data-k') !== d.k) continue;
        if (d.elId && el.id !== d.elId) continue;
        setFocus(el); return true;
      }
    }
    return false;
  }
  function refocusIfLost() {
    if (!focused || focList().indexOf(focused) < 0) restoreFocus();
  }
  function rowOf(el) {
    var n = el.parentNode;
    return (n && n.className === 'row') ? n : null;
  }
  function move(dir) {
    var list = focList(); if (!list.length) return;
    if (!focused || list.indexOf(focused) < 0) {
      if (restoreFocus()) return;
      /* Foco perdido (re-render): volta p/ item mais perto de onde
         estava, NUNCA joga pra cima/top da tela. */
      if (lastFocusRect) {
        var near = null, nearScore = 1e18, ni, nb, ndx, ndy, nscore;
        for (ni = 0; ni < list.length; ni++) {
          nb = list[ni].getBoundingClientRect();
          ndx = nb.left + nb.width / 2 - lastFocusRect.x;
          ndy = nb.top + nb.height / 2 - lastFocusRect.y;
          nscore = ndx * ndx + ndy * ndy;
          if (nscore < nearScore) { nearScore = nscore; near = list[ni]; }
        }
        if (near) { setFocus(near); return; }
      }
      var first = document.querySelector('#page .card, #page .connectcard, #page .setrow, #page .trow, #page .key, .tab.active');
      setFocus(first || list[0]); return;
    }
    var r = focused.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var myRow = rowOf(focused);
    var best = null, bestScore = 1e18, i;
    for (i = 0; i < list.length; i++) {
      var el = list[i];
      if (el === focused) continue;
      var b = el.getBoundingClientRect();
      if (!b.width || !b.height) continue;
      var bx = b.left + b.width / 2, by = b.top + b.height / 2;
      var dx = bx - cx, dy = by - cy, gap, cross, overlap, score;
      if (dir === 'left' && dx > -12) continue;
      if (dir === 'right' && dx < 12) continue;
      if (dir === 'up' && dy > -12) continue;
      if (dir === 'down' && dy < 12) continue;
      /* Nao pular para item cortado fora da tela: some da vista. Item de
         prateleira so entra na vertical se estiver visivel nela; na
         horizontal, so o da mesma prateleira (a rolagem revela). */
      var elRow = rowOf(el);
      if (dir === 'up' || dir === 'down') {
        if (bx < 0 || bx > 1920) continue;
        if (elRow && elRow !== myRow) {
          var rr2 = elRow.getBoundingClientRect();
          if (b.right < rr2.left + 30 || b.left > rr2.right - 30) continue;
        }
      } else {
        if (by < -180 || by > 1260) continue;
        if (elRow && elRow !== myRow) {
          var rr3 = elRow.getBoundingClientRect();
          if (b.right < rr3.left + 30 || b.left > rr3.right - 30) continue;
        }
      }
      if (dir === 'down') { gap = Math.max(0, b.top - r.bottom); cross = Math.abs(dx);
        overlap = Math.min(r.right, b.right) - Math.max(r.left, b.left); }
      else if (dir === 'up') { gap = Math.max(0, r.top - b.bottom); cross = Math.abs(dx);
        overlap = Math.min(r.right, b.right) - Math.max(r.left, b.left); }
      else if (dir === 'right') { gap = Math.max(0, b.left - r.right); cross = Math.abs(dy);
        overlap = Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top); }
      else { gap = Math.max(0, r.left - b.right); cross = Math.abs(dy);
        overlap = Math.min(r.bottom, b.bottom) - Math.max(r.top, b.top); }
      score = gap + cross * 4 - (overlap > 0 ? Math.min(overlap, 220) * 2 : 0);
      if ((dir === 'left' || dir === 'right') && elRow && elRow === myRow) score -= 400;
      if (score < bestScore) { bestScore = score; best = el; }
    }
    if (best) setFocus(best, true); /* centralizado na tela */
    else ensureVisible(focused, true); /* borda: fica onde esta, sempre visivel */
  }
  function focusFirst(sel) { var el = document.querySelector(sel); if (!el) return false; setFocus(el); return true; }
  /* Re-render mantendo o foco onde estava (nao joga pra cima). */
  function focusKeep() {
    var d = lastFocusDesc;
    if (!d || !d.act || d.act === 'tab') return false;
    var n = document.querySelectorAll('#page .foc'), i, el;
    for (i = 0; i < n.length; i++) {
      el = n[i];
      if (el.getAttribute('data-act') !== d.act) continue;
      if (d.id && el.getAttribute('data-id') !== d.id) continue;
      if (d.elId && el.id !== d.elId) continue;
      setFocus(el); return true;
    }
    return false;
  }

  /* ---------- abas ---------- */
  function renderTabs() {
    var h = '', i;
    for (i = 0; i < TABS.length; i++)
      h += '<div class="tab foc' + (TABS[i].id === tab ? ' active' : '') + '" data-act="tab" data-id="' + TABS[i].id + '">' + TABS[i].label + '</div>';
    tabsEl.innerHTML = h;
  }
  function stopPoll() { if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    for (var i = 0; i < pairSockets.length; i++) { try { pairSockets[i].close(); } catch (e) {} }
    pairSockets = []; }
  function go(id) {
    stopPoll(); backFn = null;
    if (id === 'now' && tab !== 'now') fromTab = tab;
    tab = id; renderTabs(); page.scrollTop = 0; updateMini();
    if (id === 'home') renderHome();
    else if (id === 'library') renderLibrary();
    else if (id === 'search') renderSearch();
    else if (id === 'now') renderNow();
    else if (id === 'ext') renderExt();
    else renderSettings();
  }

  /* ---------- capas / cards ---------- */
  function isSpotifyItem(st) {
    return !!(st && (st.spotifyId || st.albumId || st.artistId ||
      st.kind === 'playlist' || st.kind === 'album' || st.kind === 'artist' ||
      /spotify/i.test((st.sub || '') + ' ' + (st.name || ''))));
  }
  function coverFor(st) { return (st && st.img) || (isSpotifyItem(st) ? SPOTIFY_COVER : ''); }
  function coverHtml(st, cls) {
    var img = coverFor(st);
    if (img) return '<div class="' + cls + (img === SPOTIFY_COVER ? ' spotify-cover' : '') + '" style="background:#000"><img src="' + esc(bigImg(st)) + '" onerror="this.style.display=\'none\'"><div class="note">♪</div></div>';
    return '<div class="' + cls + '" style="' + seedGrad(st.name) + '"><div class="note">♪</div></div>';
  }
  function bigImg(it) {
    var u = coverFor(it);
    if (!u) return '';
    var m = /i\.ytimg\.com\/vi\/([\w-]{11})\//.exec(u);
    if (m) return 'https://i.ytimg.com/vi/' + m[1] + '/hqdefault.jpg';
    return u;
  }
  function setBackdrop(it) {
    var bd = document.getElementById('backdrop');
    if (!bd) return;
    if (it && coverFor(it) && !prefs().eco)
      bd.innerHTML = '<img id="backdrop-img" src="' + esc(bigImg(it)) + '" onerror="this.style.display=\'none\'">';
    else bd.innerHTML = '';
    bd.style.cssText = seedGrad(it ? it.name : 'Cafezeira') + ';opacity:1';
  }
  var canvasVideo = null;
  function stopCanvas() {
    if (canvasVideo) { try { canvasVideo.pause(); canvasVideo.removeAttribute('src'); canvasVideo.load(); } catch (e) {} canvasVideo.className = 'hidden'; }
  }
  function startCanvas(url, it) {
    var mode = prefs().canvas;
    if (!url || mode === 'off' || prefs().eco || !it || it.kind === 'radio') { stopCanvas(); return; }
    if (mode === 'sometimes' && !/official|oficial|clipe|music video|vevo/i.test(it.ytTitle || it.name || '')) { stopCanvas(); return; }
    if (!canvasVideo) {
      canvasVideo = document.createElement('video');
      canvasVideo.id = 'canvas-video'; canvasVideo.muted = true; canvasVideo.loop = true;
      canvasVideo.setAttribute('playsinline', ''); canvasVideo.setAttribute('muted', '');
      document.body.insertBefore(canvasVideo, document.body.firstChild);
    }
    canvasVideo.className = '';
    if (canvasVideo.getAttribute('src') !== url) { canvasVideo.src = url; }
    try { var pr = canvasVideo.play(); if (pr && pr.catch) pr.catch(function () { stopCanvas(); }); } catch (e) { stopCanvas(); }
  }
  function cardHtml(st, idx, listId) {
    var act = st.kind === 'ytplaylist' ? 'open-yt-playlist' : st.kind === 'playlist' ? 'open-playlist' : st.kind === 'album' ? 'open-album' : st.kind === 'artist' ? 'open-artist' : 'play';
    return '<div class="card foc" data-act="' + act + '" data-list="' + listId + '" data-idx="' + idx + '">' +
      coverHtml(st, 'cover') + '<div class="card-name">' + esc(st.name) + '</div>' +
      '<div class="card-sub">' + esc(st.sub || '') + (st.bitrate ? ' · ' + st.bitrate + ' kbps' : '') + '</div></div>';
  }
  function shelfHtml(title, list, listId) {
    if (!list || !list.length) return '';
    lists[listId] = list;
    var h = '<div class="shelf"><div class="shelf-title">' + esc(title) +
      ' <span class="shelf-count">(' + list.length + ')</span></div><div class="row">', i;
    for (i = 0; i < Math.min(list.length, 12); i++) h += cardHtml(list[i], i, listId);
    if (list.length > 12)
      h += '<div class="card foc shelf-more" data-act="shelf-all" data-list="' + listId +
        '" data-id="' + esc(title) + '"><div class="cover"><div class="note">&#8594;</div></div>' +
        '<div class="card-name">Ver tudo</div><div class="card-sub">' + list.length + ' itens</div></div>';
    return h + '</div></div>';
  }
  function renderCardGrid(title, list, listId) {
    stopPoll(); backFn = function () { go('library'); };
    lists[listId] = list;
    var h = '<div class="greet">' + esc(title) + '</div><div class="greet-sub">' + list.length +
      ' itens · tudo que foi puxado</div><div class="grid-wrap">', i;
    for (i = 0; i < list.length; i++) h += cardHtml(list[i], i, listId);
    page.innerHTML = h + '</div>'; page.scrollTop = 0; focusFirst('.card');
  }
  function rowHtml(it, idx, listId) {
    return '<div class="trow foc" data-act="play" data-list="' + listId + '" data-idx="' + idx + '">' +
      '<span class="tnum">' + (idx + 1) + '</span>' +
      (coverFor(it) ? '<img class="timg" src="' + esc(coverFor(it)) + '" onerror="this.style.display=\'none\'">' : '<span class="timg ph">♪</span>') +
      '<span class="tmain"><span class="tname">' + esc(it.name) + '</span><small>' + esc(it.sub || '') + '</small></span>' +
      '<span class="tdur">' + fmtDur(it.duration) + '</span></div>';
  }
  function greeting() { var h = new Date().getHours(); return h < 6 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; }

  /* ================= Spotify ================= */
  var SP_SCOPES = 'playlist-read-private playlist-read-collaborative user-library-read user-library-modify user-top-read user-read-private user-read-recently-played user-read-currently-playing user-read-playback-state user-follow-read user-follow-modify playlist-modify-private playlist-modify-public';
  var SP_DEFAULT_REDIRECT = 'https://cafezl.github.io/cafezeira/spotify-callback.html';
  var SP_CONFIG_URL = 'https://cafezl.github.io/cafezeira/spotify-config.json';
  var SP_CONNECT_URL = 'https://cafezl.github.io/cafezeira/connect.html';
  function sp() { return store('cafezeira_spotify') || {}; }
  function spSave(patch) { var s = sp(), k; for (k in patch) if (patch.hasOwnProperty(k)) s[k] = patch[k]; store('cafezeira_spotify', s); return s; }
  function spConnected() { var s = sp(); return !!(s.refresh || s.access); }
  /* App do Spotify em modo desenvolvimento exige Premium ativo do DONO
     do app; sem isso a API devolve 403 e a biblioteca nao sincroniza.
     Nao e culpa da conta de quem ouve: avisamos e seguimos sem API
     (YouTube equivalente, radio, favoritos/recentes/downloads e o
     cache ja salvo continuam tocando). */
  function spBlocked() { return !!sp().apiBlocked; }
  function spBlockText() {
    return 'Spotify bloqueado sem Premium: o app do Cafezeira esta em modo ' +
      'desenvolvimento e o Spotify exige Premium ativo do dono do app para ' +
      'liberar a biblioteca. Sem isso, uso o modo sem API: busca e play pelo ' +
      'YouTube, radio ao vivo, favoritos, recentes, downloads e o que ja ' +
      'estiver salvo nesta TV.';
  }
  function spNoticeHtml() {
    return spBlocked() ? '<div class="notice">⚠️ ' + esc(spBlockText()) + '</div>' : '';
  }
  function spErrText(d) {
    if (!d) return '';
    if (d.error && d.error.message) return String(d.error.message);
    if (d.error_description) return String(d.error_description);
    if (typeof d.error === 'string') return d.error;
    return '';
  }
  var lastSpError = '';
  function spIsBlock(status, d) {
    if (status !== 403) return false;
    return /premium|developer|not registered|allowlist|registered in|quota|forbidden|subscription/i.test(spErrText(d));
  }
  function spMarkBlocked() {
    if (!spBlocked()) logEvent('erro', 'Spotify bloqueado sem Premium do dono do app · modo sem API');
    if (!spBlocked()) { spSave({ apiBlocked: true, apiBlockedAt: Date.now() }); homeCache = null; }
    syncBadge('Spotify sem Premium · playlists públicas pelo embed');
  }
  function spClearBlocked() { if (spBlocked()) spSave({ apiBlocked: false, apiBlockedAt: 0 }); }
  function spToken(cb) {
    var s = sp();
    if (s.access && s.expires && s.expires > Date.now() + 60000) { cb(s.access); return; }
    if (!s.refresh || !s.clientId) { cb(null); return; }
    xhr2('POST', 'https://accounts.spotify.com/api/token',
      { 'Content-Type': 'application/x-www-form-urlencoded' },
      form({ grant_type: 'refresh_token', refresh_token: s.refresh, client_id: s.clientId }),
      function (d) {
        spSave({ access: d.access_token, expires: Date.now() + (d.expires_in || 3600) * 1000, refresh: d.refresh_token || s.refresh });
        cb(d.access_token);
      }, function (status, d) { if (spIsBlock(status, d)) spMarkBlocked(); cb(null); });
  }
  function spApiM(method, path, ok, fail, bodyObj) {
    spToken(function (tok) {
      if (!tok) { fail(401); return; }
      xhr2(method, 'https://api.spotify.com/v1' + path, bodyObj ? { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' } : { Authorization: 'Bearer ' + tok }, bodyObj ? JSON.stringify(bodyObj) : null,
        function (d) { spClearBlocked(); ok(d); },
        function (status, data) {
          lastSpError = status + (spErrText(data) ? ': ' + spErrText(data) : '');
          if (spIsBlock(status, data)) spMarkBlocked();
          if (status === 401) { spSave({ access: null, expires: 0 }); spToken(function (t2) {
            if (!t2) { fail(401, data); return; }
            xhr2(method, 'https://api.spotify.com/v1' + path, bodyObj ? { Authorization: 'Bearer ' + t2, 'Content-Type': 'application/json' } : { Authorization: 'Bearer ' + t2 }, bodyObj ? JSON.stringify(bodyObj) : null,
              function (d) { spClearBlocked(); ok(d); },
              function (s2, d2) { if (spIsBlock(s2, d2)) spMarkBlocked(); fail(s2, d2); });
          }); } else fail(status, data);
        });
    });
  }
  function spApi(path, ok, fail) { spApiM('GET', path, ok, fail); }
  function spTrack(t) {
    if (!t || !t.id) return null;
    var artists = [], i;
    for (i = 0; i < (t.artists || []).length; i++) artists.push(t.artists[i].name);
    return { kind: 'track', spotifyId: t.id, name: t.name, sub: artists.join(', '), artist: artists[0] || '',
      img: t.album && t.album.images && t.album.images.length ? t.album.images[0].url : '',
      duration: t.duration_ms || 0, album: t.album ? t.album.name : '', albumId: t.album ? t.album.id : '',
      artistId: t.artists && t.artists.length ? t.artists[0].id : '' };
  }
  function spTracks(items, wrapped) {
    var out = [], i, t;
    for (i = 0; i < (items || []).length; i++) { t = spTrack(wrapped ? items[i].track : items[i]); if (t) out.push(t); }
    return out;
  }
  function spPlaylists(ok) {
    spApi('/me/playlists?limit=50', function (d) {
      var out = [], i, p;
      for (i = 0; i < (d.items || []).length; i++) { p = d.items[i]; if (!p) continue;
        out.push({ kind: 'playlist', playlistId: p.id, name: p.name, img: p.images && p.images.length ? p.images[0].url : '',
          sub: (p.tracks ? p.tracks.total : 0) + ' faixas · ' + (p.owner ? p.owner.display_name || '' : '') }); }
      ok(out);
    }, function () { ok([]); });
  }


  /* ===== Spotify sem Premium: so puxar playlists publicas =====
     Ser dono do app NAO da Premium gratis e a Web API em modo
     desenvolvimento segue bloqueada sem Premium do dono. O caminho
     que funciona sem login/Premium e o publico: oEmbed oficial
     (titulo/capa, CORS liberado) + JSON da pagina embed publica
     (faixas, ate ~100). So playlist PUBLICA: privada, curtidas e
     biblioteca inteira nao aparecem aqui. Toca pelo equivalente. */
  function publicPlaylists() { return store('cafezeira_public_playlists') || []; }
  function savePublicPlaylists(l) { store('cafezeira_public_playlists', (l || []).slice(0, 200)); }
  function spPublicParse(input) {
    var t = String(input || ''), out = [], seen = {}, m, re = /(?:open\.spotify\.com\/(?:intl-[a-z-]+\/)?|spotify:)(playlist|album|user)[:\/]([A-Za-z0-9._-]{2,60})/g;
    while ((m = re.exec(t)) !== null) {
      var key = m[1] + ':' + m[2];
      if (!seen[key]) { seen[key] = 1; out.push({ type: m[1], id: m[2] }); }
    }
    if (!out.length) {
      var bare = t.replace(/^\s+|\s+$/g, '');
      if (/^[A-Za-z0-9]{18,40}$/.test(bare)) out.push({ type: 'playlist', id: bare });
    }
    return out;
  }
  function spOembed(type, id, ok, fail) {
    xhr2('GET', 'https://open.spotify.com/oembed?url=' + encodeURIComponent('spotify:' + type + ':' + id),
      null, null, function (d) { if (d && (d.title || d.thumbnail_url)) ok(d); else fail(); },
      function () { fail(); });
  }
  function spEmbedEntity(html) {
    var m = /<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/.exec(String(html || ''));
    if (!m) return null;
    var data; try { data = JSON.parse(m[1]); } catch (e) { return null; }
    var found = null;
    (function walk(o, depth) {
      if (found || !o || typeof o !== 'object' || depth > 9) return;
      if (o.trackList && o.trackList.length && (o.name || o.title)) { found = o; return; }
      for (var k in o) if (o.hasOwnProperty(k)) { walk(o[k], depth + 1); if (found) return; }
    })(data, 0);
    return found;
  }
  function spEmbedCover(ent) {
    var srcs = ent && ent.coverArt && ent.coverArt.sources, best = '', bw = -1, i;
    for (i = 0; srcs && i < srcs.length; i++)
      if (srcs[i] && srcs[i].url && (srcs[i].width || 0) > bw) { bw = srcs[i].width || 0; best = srcs[i].url; }
    return best || (ent && ent.visualIdentity && ent.visualIdentity.image &&
      ent.visualIdentity.image[0] && ent.visualIdentity.image[0].url) || '';
  }
  function spEmbedFetch(type, id, ok, fail) {
    xhr2('GET', 'https://open.spotify.com/embed/' + type + '/' + id, null, null,
      function (d, status, text) {
        var ent = spEmbedEntity(text);
        if (!ent) { fail(); return; }
        var tracks = [], i, t, uri, dur;
        for (i = 0; i < ent.trackList.length; i++) {
          t = ent.trackList[i] || {}; uri = String(t.uri || '');
          var tid = uri.split(':').pop();
          if (!t.title || !tid) continue;
          dur = t.duration || t.durationMs || 0;
          if (dur && dur < 10000) dur = dur * 1000;
          tracks.push({ kind: 'track', spotifyId: tid, name: t.title,
            sub: t.subtitle || '', artist: (t.subtitle || '').split(',')[0] || '',
            img: spEmbedCover(ent), duration: dur, album: type === 'album' ? (ent.name || '') : '' });
        }
        if (!tracks.length) { fail(); return; }
        ok({ name: ent.name || ent.title || '', img: spEmbedCover(ent), tracks: tracks,
          total: ent.trackList.length });
      }, function () { fail(); });
  }
  function publicTracksCache() { return store('cafezeira_public_tracks') || {}; }
  function cachePublicTracks(id, tracks) {
    var c = publicTracksCache(); c[id] = { at: Date.now(), tracks: tracks.slice(0, 1000) };
    var keys = Object.keys(c);
    while (keys.length > 20) { delete c[keys.shift()]; }
    store('cafezeira_public_tracks', c);
  }
  function upsertPublicPlaylist(pl) {
    var list = publicPlaylists().filter(function (x) { return x.playlistId !== pl.playlistId; });
    list.unshift(pl); savePublicPlaylists(list); homeCache = null;
  }
  /* ===== Perfil publico: TODAS as playlists publicas, sem Premium =====
     A pagina embed publica traz um token anonimo de sessao; com ele,
     /users/{id}/playlists lista as playlists PUBLICAS do perfil
     (testado 2026-12-23: 200, total real, paginando). Privadas e
     curtidas nao aparecem - isso segue sendo a API com Premium. */
  var spAnon = { token: '', exp: 0 };
  function spAnonToken(cb) {
    if (spAnon.token && spAnon.exp > Date.now() + 60000) { cb(spAnon.token); return; }
    var seed = (publicPlaylists()[0] && publicPlaylists()[0].playlistId) || '37i9dQZF1DXcBWIGoYBM5M';
    xhr2('GET', 'https://open.spotify.com/embed/playlist/' + seed, null, null,
      function (d, status, text) {
        var m = /"accessToken"\s*:\s*"([^"]+)"/.exec(String(text || ''));
        var e = /"accessTokenExpirationTimestampMs"\s*:\s*(\d+)/.exec(String(text || ''));
        if (!m) { logEvent('erro', 'Perfil publico: pagina embed nao trouxe token anonimo'); cb(null); return; }
        spAnon = { token: m[1], exp: e ? +e[1] : Date.now() + 1800000 };
        cb(spAnon.token);
      }, function (status) {
        logEvent('erro', 'Perfil publico: embed respondeu ' + status + ' ao pedir token anonimo'); cb(null);
      });
  }
  function spAnonApi(path, ok, fail, retried) {
    spAnonToken(function (tok) {
      if (!tok) { fail(0); return; }
      xhr2('GET', 'https://api.spotify.com/v1' + path, { Authorization: 'Bearer ' + tok }, null,
        function (d) { ok(d); },
        function (status, d) {
          var msg = spErrText(d);
          if ((status === 429 || status === 401) && !retried) {
            spAnon = { token: '', exp: 0 };
            logEvent('sync', 'Spotify publico respondeu ' + status + (msg ? ' (' + msg + ')' : '') + ' · tentando de novo com token novo');
            setTimeout(function () { spAnonApi(path, ok, fail, true); }, status === 429 ? 4000 : 500);
            return;
          }
          logEvent('erro', 'Spotify publico recusou ' + path + ': ' + status + (msg ? ' ' + msg : ''));
          fail(status);
        });
    });
  }
  function spProfile() { return store('cafezeira_sp_profile') || {}; }
  function importPublicProfile(userId, done) {
    if (!userId) { done(0); return; }
    var items = [], total = 0;
    function page(offset) {
      spAnonApi('/users/' + encodeURIComponent(userId) + '/playlists?limit=50&offset=' + offset,
        function (d) {
          var got = (d && d.items) || [], i, pl;
          total = (d && d.total) || total;
          for (i = 0; i < got.length; i++) { pl = got[i]; if (!pl || !pl.id) continue;
            items.push({ kind: 'playlist', public: true, profile: true, playlistId: pl.id,
              name: pl.name || 'Playlist pública',
              img: pl.images && pl.images.length ? pl.images[0].url : '',
              total: pl.tracks ? pl.tracks.total : 0,
              sub: (pl.tracks ? pl.tracks.total : 0) + ' faixas · pública do perfil · sem Premium' }); }
          if (got.length && items.length < total && offset < 500) { page(offset + got.length); return; }
          var keep = publicPlaylists().filter(function (x) { return !x.profile; });
          var seen = {}, merged = [], j;
          for (j = 0; j < items.length; j++) if (!seen[items[j].playlistId]) { seen[items[j].playlistId] = 1; merged.push(items[j]); }
          for (j = 0; j < keep.length; j++) if (!seen[keep[j].playlistId || keep[j].albumId]) merged.push(keep[j]);
          savePublicPlaylists(merged); homeCache = null;
          store('cafezeira_sp_profile', { userId: userId, at: Date.now(), count: items.length, total: total });
          logEvent('sync', 'Perfil publico do Spotify: ' + items.length + ' de ' + total +
            ' playlists publicas puxadas automaticamente, sem Premium');
          done(items.length);
        },
        function (status) {
          logEvent('erro', 'Perfil publico do Spotify nao puxou (erro ' + status + ') · confira se o link do perfil esta certo e as playlists estao publicas/no perfil');
          done(0);
        });
    }
    logEvent('sync', 'Puxando TODAS as playlists publicas do perfil do Spotify, sem Premium…');
    page(0);
  }
  /* Faixas completas de playlist publica via token anonimo (pagina
     ate acabar; embed so traz ~100). */
  function spPublicTracksAll(playlistId, ok, fail) {
    var items = [], total = 0;
    function page(offset) {
      spAnonApi('/playlists/' + playlistId + '/tracks?limit=100&offset=' + offset,
        function (d) {
          var got = (d && d.items) || [];
          total = (d && d.total) || total;
          items = items.concat(spTracks(got, true));
          if (got.length && items.length < total && offset < 10000) { page(offset + got.length); return; }
          if (!items.length) { fail(); return; }
          logEvent('sync', 'Playlist publica: ' + items.length + ' de ' + (total || items.length) + ' faixas puxadas sem Premium');
          ok(items, total || items.length);
        }, function () { if (items.length) ok(items, total || items.length); else fail(); });
    }
    page(0);
  }
  /* Importa links publicos: oEmbed (titulo/capa) + embed (faixas). */
  function importPublicPlaylists(items, done) {
    var users = (items || []).filter(function (x) { return x.type === 'user'; });
    var queue = (items || []).filter(function (x) { return x.type !== 'user'; }).slice(0, 20), added = 0;
    if (users.length) {
      importPublicProfile(users[0].id, function (n) {
        added += n;
        if (!queue.length) { done(added); return; }
        next();
      });
      return;
    }
    function next() {
      var it = queue.shift();
      if (!it) { done(added); return; }
      var pl = { kind: it.type === 'album' ? 'album' : 'playlist', public: true,
        name: it.type === 'album' ? 'Álbum do Spotify' : 'Playlist do Spotify',
        img: '', sub: 'Pública · sem Premium' };
      if (it.type === 'album') pl.albumId = it.id; else pl.playlistId = it.id;
      spOembed(it.type, it.id, function (d) {
        if (d.title) pl.name = d.title;
        if (d.thumbnail_url) pl.img = d.thumbnail_url;
        finish();
      }, finish);
      var finished = false;
      function finish() {
        if (finished) return; finished = true;
        spEmbedFetch(it.type, it.id, function (r) {
          if (r.name) pl.name = r.name;
          if (r.img) pl.img = r.img;
          pl.sub = r.tracks.length + ' faixas · pública · sem Premium';
          cachePublicTracks(it.id, r.tracks);
          upsertPublicPlaylist(pl); added++; next();
        }, function () {
          /* Sem faixas pelo embed: guarda titulo/capa do oEmbed; ao
             abrir, tenta embed de novo e cai p/ equivalente YouTube. */
          if (pl.img || pl.name !== 'Playlist do Spotify') { upsertPublicPlaylist(pl); added++; }
          next();
        });
      }
    }
    next();
  }
  function refreshPublicPlaylists(done) {
    var prof = spProfile(), list = publicPlaylists().filter(function (pl) { return !pl.profile; });
    function rest(n0) {
      if (!list.length) { if (done) done(n0); return; }
      importPublicPlaylists(list.map(function (pl) {
        return { type: pl.kind === 'album' ? 'album' : 'playlist', id: pl.playlistId || pl.albumId };
      }), function (n) { if (done) done(n0 + n); });
    }
    if (prof.userId) importPublicProfile(prof.userId, rest);
    else rest(0);
  }


  /* ================= sincronizacao continua Spotify =================
     Cache local + sync na abertura, periodico, ao voltar p/ Inicio/
     Biblioteca se velho, e manual. So re-renderiza se algo mudou.
     Curtir na TV sincroniza de volta (user-library-modify). */
  function spImgCompact(u) {
    var m = /i\.scdn\.co\/image\/([A-Za-z0-9]+)/.exec(u || '');
    return m ? 'spimg:' + m[1] : (u || '');
  }
  function spImgExpand(u) {
    return u && u.indexOf('spimg:') === 0 ? 'https://i.scdn.co/image/' + u.slice(6) : (u || '');
  }
  function spCacheExpandList(list) {
    var out = [], i, it, k, copy;
    for (i = 0; list && i < list.length; i++) { it = list[i]; copy = {};
      for (k in it) if (it.hasOwnProperty(k)) copy[k] = it[k];
      copy.img = spImgExpand(it.img); out.push(copy); }
    return out;
  }
  function spCacheCompactList(list) {
    var out = [], i, it, k, copy;
    for (i = 0; list && i < list.length; i++) { it = list[i]; copy = {};
      for (k in it) if (it.hasOwnProperty(k)) copy[k] = it[k];
      copy.img = spImgCompact(it.img); out.push(copy); }
    return out;
  }
  function spCache() {
    var c = store('cafezeira_spcache') || {}, keys = ['playlists','liked','top','recent','albums','artists','topArtists'], i;
    for (i = 0; i < keys.length; i++) if (c[keys[i]]) c[keys[i]] = spCacheExpandList(c[keys[i]]);
    return c;
  }
  function spCacheSave(patch) {
    var c = store('cafezeira_spcache') || {}, k;
    var keys = { playlists: 1, liked: 1, top: 1, recent: 1, albums: 1, artists: 1, topArtists: 1 };
    for (k in patch) if (patch.hasOwnProperty(k)) c[k] = keys[k] ? spCacheCompactList(patch[k]) : patch[k];
    if (!store('cafezeira_spcache', c)) {
      /* Armazenamento da TV cheio: curtidas/playlists ficam, o resto
         encolhe - e o Registro diz, em vez de sumir em silencio. */
      logEvent('erro', 'Armazenamento cheio salvando biblioteca · encolhendo cache p/ caber curtidas/playlists');
      c.topArtists = (c.topArtists || []).slice(0, 20); c.albums = (c.albums || []).slice(0, 100);
      c.top = (c.top || []).slice(0, 50); c.recent = (c.recent || []).slice(0, 30);
      if (!store('cafezeira_spcache', c)) {
        c.artists = (c.artists || []).slice(0, 200);
        if (!store('cafezeira_spcache', c)) logEvent('erro', 'Nao coube salvar a biblioteca nesta TV (armazenamento cheio)');
      }
    }
    return spCache();
  }
  function syncBadge(txt) { var el = document.getElementById('syncbadge'); if (el) el.textContent = txt || ''; }
  function lastSyncStr() {
    var c = spCache(); if (!c.lastSync) return 'nunca';
    var d = new Date(c.lastSync);
    return (d.getHours() < 10 ? '0' : '') + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes() + ':' + (d.getSeconds() < 10 ? '0' : '') + d.getSeconds();
  }
  function sigOf(c) {
    function ids(list, k) { var o = [], i; list = list || []; for (i = 0; i < list.length; i++) o.push(list[i][k] || list[i].name); return o.join(','); }
    return [ids(c.playlists, 'playlistId'), ids(c.liked, 'spotifyId'), ids(c.top, 'spotifyId'),
      ids(c.recent, 'spotifyId'), ids(c.albums, 'albumId'), ids(c.artists, 'artistId')].join('|');
  }
  function rerenderPreservingFocus() {
    if (pollTimer) return;
    var fa = focused ? focused.getAttribute('data-act') : null;
    var fl = focused ? focused.getAttribute('data-list') : null;
    var fi = focused ? focused.getAttribute('data-idx') : null;
    var fid = focused ? focused.getAttribute('data-id') : null;
    if (tab === 'home') renderHome();
    else if (tab === 'library') renderLibrary();
    else if (tab === 'ext') renderExt();
    else if (tab === 'settings') renderSettings();
    else return;
    var sel = null;
    if (fa) {
      var nodes = document.querySelectorAll('[data-act="' + fa + '"]'), i;
      for (i = 0; i < nodes.length; i++) {
        if (fl && nodes[i].getAttribute('data-list') !== fl) continue;
        if (fi && nodes[i].getAttribute('data-idx') !== fi) continue;
        if (fid && nodes[i].getAttribute('data-id') !== fid) continue;
        sel = nodes[i]; break;
      }
    }
    if (sel) setFocus(sel);
  }
  function spPaged(path, max, ok) {
    var items = [], total = 0;
    function next(offset) {
      var sep = path.indexOf('?') >= 0 ? '&' : '?';
      spApi(path + sep + 'limit=50&offset=' + offset, function (d) {
        var got = d.items || [];
        total = d.total || total;
        items = items.concat(got);
        if (total && items.length % 500 < 50 && items.length < total)
          logEvent('sync', 'Puxando ' + path + ': ' + items.length + ' de ' + total + '…');
        if (got.length && items.length < max && (d.next || items.length < total))
          next(offset + got.length);
        else ok(items, null, total);
      }, function (st) {
        if (items.length) logEvent('erro', 'Puxada parcial ' + path + ': ' + items.length + ' de ' + (total || '?') + ' · erro ' + (lastSpError || st));
        ok(items.length ? items : null, st, total);
      });
    }
    next(0);
  }
  function syncSpotify(manual, done) {
    if (syncRunning || !ext().spotify || !spConnected()) { if (done) done(false); return; }
    if (spBlocked() && !manual) { syncBadge('Spotify sem Premium · playlists públicas pelo embed'); if (done) done(false); return; }
    if (manual) spClearBlocked(); /* tentar de novo: Premium pode ter voltado */
    syncRunning = true; syncBadge('⟳ Sincronizando Spotify…'); logEvent('sync', 'Sincronizando biblioteca do Spotify…');
    var before = sigOf(spCache()), patch = {}, pending = 7, hadError = 0, scopeError = false;
    function fin() {
      if (--pending > 0) return;
      syncRunning = false;
      patch.lastSync = Date.now();
      var c = spCacheSave(patch);
      var changed = sigOf(c) !== before;
      if (!spBlocked() && scopeError && hadError >= 3 && !patch.playlists && !patch.liked) spMarkBlocked();
      logEvent(spBlocked() ? 'erro' : 'sync', spBlocked() ? 'Sincronização bloqueada sem Premium' :
        scopeError ? 'Spotify recusou (' + lastSpError + ') · sem Premium do dono ou reconectar pelo QR' :
        'Biblioteca sincronizada · ' + ((patch.playlists || []).length) + (patch.playlistsTotal ? ' de ' + patch.playlistsTotal : '') + ' playlists, ' +
        ((patch.liked || []).length) + (patch.likedTotal ? ' de ' + patch.likedTotal : '') + ' curtidas, ' + ((patch.artists || []).length) + ' artistas seguidos, ' +
        ((patch.albums || []).length) + ' álbuns' + (hadError ? ' · ' + hadError + ' erro(s): ' + lastSpError : ''));
      syncBadge(spBlocked() ? 'Spotify bloqueado sem Premium · modo sem API' :
        scopeError ? 'Spotify: reconecte p/ novas permissões' :
        'Spotify sincronizado ' + lastSyncStr());
      if (changed || manual || spBlocked()) rerenderPreservingFocus();
      if (done) done(changed);
    }
    function err(st) { hadError++; if (st === 403) scopeError = true; }
    spPaged('/me/playlists', 1000, function (items, st, total) {
      if (items) { var out = [], i, p;
        for (i = 0; i < items.length; i++) { p = items[i]; if (!p) continue;
          out.push({ kind: 'playlist', playlistId: p.id, name: p.name, snapshot: p.snapshot_id || '',
            img: p.images && p.images.length ? p.images[0].url : '',
            sub: (p.tracks ? p.tracks.total : 0) + ' faixas · ' + (p.owner ? p.owner.display_name || '' : '') }); }
        patch.playlists = out; patch.playlistsTotal = total || out.length;
      } else err(st);
      fin();
    });
    spPaged('/me/tracks', 10000, function (items, st, total) {
      if (items) { patch.liked = spTracks(items, true); patch.likedTotal = total || patch.liked.length; }
      else err(st); fin();
    });
    spApi('/me/top/tracks?limit=50&time_range=medium_term', function (d) { patch.top = spTracks(d.items, false); fin(); },
      function (st) { err(st); fin(); });
    spApi('/me/player/recently-played?limit=30', function (d) {
      var seen = {}, out = [], i, t;
      for (i = 0; i < (d.items || []).length; i++) { t = spTrack(d.items[i].track);
        if (t && !seen[t.spotifyId]) { seen[t.spotifyId] = 1; out.push(t); } }
      patch.recent = out; fin();
    }, function (st) { err(st); fin(); });
    spPaged('/me/albums', 1000, function (items, st) {
      if (items) { var out = [], i, a;
        for (i = 0; i < items.length; i++) { a = items[i] && items[i].album; if (!a) continue;
          out.push({ kind: 'album', albumId: a.id, name: a.name,
            img: a.images && a.images.length ? a.images[0].url : '',
            sub: (a.artists && a.artists.length ? a.artists[0].name : '') + (a.total_tracks ? ' · ' + a.total_tracks + ' faixas' : '') }); }
        patch.albums = out;
      } else err(st);
      fin();
    });
    (function followPage(after, acc) {
      spApi('/me/following?type=artist&limit=50' + (after ? '&after=' + encodeURIComponent(after) : ''), function (d) {
        var list = (d.artists && d.artists.items) || [], i, a;
        for (i = 0; i < list.length; i++) { a = list[i];
          acc.push({ kind: 'artist', artistId: a.id, name: a.name,
            img: a.images && a.images.length ? a.images[0].url : '', sub: 'Artista seguido' }); }
        var cur = d.artists && d.artists.cursors && d.artists.cursors.after;
        if (cur && list.length && acc.length < 2000) followPage(cur, acc);
        else { patch.artists = acc; fin(); }
      }, function (st) { if (acc.length) patch.artists = acc; else err(st); fin(); });
    })('', []);
    spApi('/me/top/artists?limit=50&time_range=medium_term', function (d) {
      var out = [], i, a;
      for (i = 0; i < (d.items || []).length; i++) { a = d.items[i];
        out.push({ kind: 'artist', artistId: a.id, name: a.name,
          img: a.images && a.images.length ? a.images[0].url : '', sub: 'Muito ouvido por você' }); }
      patch.topArtists = out; fin();
    }, function (st) { err(st); fin(); });
  }
  function scheduleSync() {
    if (syncTimer) clearInterval(syncTimer);
    var min = prefs().syncMin;
    if (!min || !ext().sync || spBlocked()) return;
    syncTimer = setInterval(function () { syncSpotify(false); }, min * 60000);
  }
  function syncIfStale() {
    var c = spCache();
    if (ext().sync && spConnected() && !spBlocked() && (!c.lastSync || Date.now() - c.lastSync > 60000)) syncSpotify(false);
  }
  /* Seguir o Spotify: espelha o que esta tocando no celular/PC */
  function followTick() {
    if (!ext().follow || !spConnected() || spBlocked() || resolving) return;
    spApi('/me/player/currently-playing', function (d) {
      if (!d || !d.is_playing || !d.item) return;
      var t = spTrack(d.item);
      if (!t || t.spotifyId === followLastId) return;
      followLastId = t.spotifyId;
      if (current && current.spotifyId === t.spotifyId && playing) return;
      playItem(t, [t], 0);
    }, function () {});
  }
  function scheduleFollow() {
    if (followTimer) clearInterval(followTimer);
    if (!ext().follow) return;
    followTimer = setInterval(followTick, 15000);
  }
  function spLikeSync(it, like) {
    if (!it.spotifyId || !spConnected() || spBlocked()) return;
    spApiM(like ? 'PUT' : 'DELETE', '/me/tracks?ids=' + it.spotifyId, function () {
      var c = spCache(), liked = c.liked || [], i, found = false;
      for (i = 0; i < liked.length; i++) if (liked[i].spotifyId === it.spotifyId) found = true;
      if (like && !found) liked.unshift(it);
      if (!like) liked = liked.filter(function (x) { return x.spotifyId !== it.spotifyId; });
      spCacheSave({ liked: liked });
    }, function () {});
  }
  function isLiked(it) {
    if (!it || !it.spotifyId) return false;
    var liked = spCache().liked || [], i;
    for (i = 0; i < liked.length; i++) if (liked[i].spotifyId === it.spotifyId) return true;
    return false;
  }

  /* SHA-256 puro (M47 sem crypto.subtle confiavel) p/ PKCE S256 */
  function sha256(ascii) {
    var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var bytes = [], i, j;
    for (i = 0; i < ascii.length; i++) bytes.push(ascii.charCodeAt(i) & 255);
    var bitLen = bytes.length * 8;
    bytes.push(128);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (i = 7; i >= 0; i--) bytes.push(Math.floor(bitLen / Math.pow(2, i * 8)) & 255);
    var w = new Array(64);
    for (var chunk = 0; chunk < bytes.length; chunk += 64) {
      for (i = 0; i < 16; i++) w[i] = (bytes[chunk + i * 4] << 24) | (bytes[chunk + i * 4 + 1] << 16) | (bytes[chunk + i * 4 + 2] << 8) | bytes[chunk + i * 4 + 3];
      for (i = 16; i < 64; i++) {
        var s0 = rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        var s1 = rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 64; i++) {
        var S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[i] + w[i]) | 0;
        var S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H = [(H[0] + a) | 0, (H[1] + b) | 0, (H[2] + c) | 0, (H[3] + d) | 0, (H[4] + e) | 0, (H[5] + f) | 0, (H[6] + g) | 0, (H[7] + h) | 0];
    }
    var out = '';
    for (i = 0; i < 8; i++) for (j = 3; j >= 0; j--) out += String.fromCharCode((H[i] >>> (j * 8)) & 255);
    return out;
  }
  function b64url(bin) { return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function randStr(n) {
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~', out = '', i, buf = null;
    try { buf = new Uint8Array(n); (window.crypto || window.msCrypto).getRandomValues(buf); } catch (e) { buf = null; }
    for (i = 0; i < n; i++) out += chars.charAt((buf ? buf[i] : Math.floor(Math.random() * 256)) % chars.length);
    return out;
  }
  function qrImg(url, size) {
    return '<img class="qr" width="' + size + '" height="' + size + '" src="https://api.qrserver.com/v1/create-qr-code/?size=' +
      size + 'x' + size + '&margin=12&data=' + encodeURIComponent(url) + '" onerror="this.style.display=\'none\'">';
  }

  /* ================= equivalente YouTube / YT Music =================
     Sem DRM e sem login: busca a mesma musica via Piped/Invidious
     (instancias publicas) e toca o audio (m4a). Pode falhar se a
     instancia cair ou o YouTube bloquear - tentamos a proxima. */
  /* Fontes TESTADAS de verdade em 2026-12-23 (curl + ffprobe):
     - yt.chocolatemoo53.com (Invidious): busca 200, AAC itag140
       128k com som real, CORS *, local=true proxia o stream.
     - api.piped.private.coffee (Piped): busca 200, streams 500,
       playlist sem faixas. Serve p/ busca.
     - pipedapi.kavin.rocks 521, adminforge 410, api.piped.yt SSL,
       syncpundit/garuda/reallyaweso/ducks mortos ou 500.
     - inv.nadeko 403, nerdvpn 401, tiekoetter 403.
     Por isso: CORRIDA paralela, timeout curto, host que falhar fica
     de castigo 10 min. Nada de tentar um por um por minutos. */
  var PIPED = ['https://api.piped.private.coffee', 'https://pipedapi.kavin.rocks',
    'https://pipedapi.adminforge.de', 'https://api.piped.yt',
    'https://pipedapi.syncpundit.io', 'https://piped-api.garudalinux.org',
    'https://pipedapi.reallyaweso.me', 'https://pipedapi.ducks.party',
    'https://pipedapi.darkness.services', 'https://pipedapi.drgns.space',
    'https://pipedapi.leptons.xyz', 'https://pipedapi.orangenet.cc'];
  var INV_FIXED = ['https://yt.chocolatemoo53.com', 'https://invidious.f5.si', 'https://inv.nadeko.net',
    'https://invidious.nerdvpn.de', 'https://invidious.tiekoetter.com', 'https://yewtu.be'];
  var hostBadUntil = {};
  function hostOk(h) { return !hostBadUntil[h] || hostBadUntil[h] < Date.now(); }
  function hostBad(h) { hostBadUntil[h] = Date.now() + 600000; }
  var invInstances = null;
  function invList(cb) {
    if (invInstances) { cb(invInstances); return; }
    xhrT('GET', 'https://api.invidious.io/instances.json', null, null, 5000, function (list) {
      var out = INV_FIXED.slice(), i;
      for (i = 0; list && i < list.length; i++) {
        var v = list[i][1];
        if (v && v.type === 'https' && v.api && v.cors && v.uri && out.indexOf(v.uri) < 0) out.push(v.uri);
      }
      invInstances = out; cb(out);
    }, function () { invInstances = INV_FIXED.slice(); cb(invInstances); });
  }
  /* Corrida: dispara tudo junto, primeiro resultado bom ganha. */
  function race(tasks, cb) {
    if (!tasks.length) { cb(null); return; }
    var done = false, left = tasks.length;
    function fin(r) {
      if (done) return;
      if (r) { done = true; cb(r); return; }
      if (--left <= 0) { done = true; cb(null); }
    }
    for (var i = 0; i < tasks.length; i++) {
      (function (t) { try { t(fin); } catch (e) { fin(null); } })(tasks[i]);
    }
  }
  /* Corrida com prioridade: fontes preferidas largam ja; reservas so
     entram depois da graca, se nenhuma preferida resolveu. Evita a
     reserva rapida-mas-quebrada-na-TV ganhar do proxy que toca. */
  function raceDelayed(preferred, fallback, graceMs, cb) {
    var done = false, left = preferred.length + fallback.length, started = false;
    function fin(r) {
      if (done) return;
      if (r) { done = true; cb(r); return; }
      if (--left <= 0) { done = true; cb(null); }
    }
    function start(list) { for (var i = 0; i < list.length; i++) (function (t) { try { t(fin); } catch (e) { fin(null); } })(list[i]); }
    start(preferred);
    if (!fallback.length) return;
    setTimeout(function () { if (!done && !started) { started = true; start(fallback); } }, graceMs);
    /* se todas as preferidas falharem antes da graca, reservas ja */
    var iv = setInterval(function () {
      if (done || started) { clearInterval(iv); return; }
      if (left <= fallback.length) { clearInterval(iv); started = true; start(fallback); }
    }, 200);
  }
  function scoreCand(cand, item) {
    var score = 0, t = norm(cand.title), name = norm(item.name), artist = norm(item.artist || item.sub);
    if (t.indexOf(name) >= 0) score += 50;
    if (artist && norm(cand.author).indexOf(artist) >= 0) score += 30;
    if (artist && t.indexOf(artist) >= 0) score += 15;
    if (item.duration && cand.duration) {
      var diff = Math.abs(item.duration / 1000 - cand.duration);
      score += diff < 3 ? 40 : diff < 10 ? 25 : diff < 30 ? 5 : -40;
    }
    var bad = ['live', 'cover', 'karaoke', 'remix', 'sped up', 'slowed', 'instrumental', 'ao vivo'];
    for (var i = 0; i < bad.length; i++) if (t.indexOf(bad[i]) >= 0 && name.indexOf(bad[i]) < 0) score -= 25;
    if (t.indexOf('official audio') >= 0 || t.indexOf('audio oficial') >= 0) score += 10;
    return score;
  }
  function pickBest(cands, item) {
    var best = null, bs = -1e9, i, s;
    for (i = 0; i < cands.length; i++) { s = scoreCand(cands[i], item); if (s > bs) { bs = s; best = cands[i]; } }
    return best;
  }
  /* Innertube direto da TV (IP residencial; config.xml tem access
     origin=*). Se o YouTube barrar, as outras fontes da corrida
     cobrem - nenhuma fonte sozinha segura o play. */
  function innertube(path, body, ms, ok, fail) {
    xhrT('POST', 'https://www.youtube.com/youtubei/v1/' + path + '?prettyPrint=false',
      { 'Content-Type': 'application/json' }, JSON.stringify(body), ms, ok, fail);
  }
  function itContext(client) {
    var clients = {
      ANDROID_VR: { clientName: 'ANDROID_VR', clientVersion: '1.60.19', deviceMake: 'Oculus', deviceModel: 'Quest 3', osName: 'Android', osVersion: '12L', hl: 'pt', gl: 'BR' },
      IOS: { clientName: 'IOS', clientVersion: '19.09.3', deviceMake: 'Apple', deviceModel: 'iPhone16,2', osName: 'iPhone', osVersion: '17.5.1.21F90', hl: 'pt', gl: 'BR' },
      ANDROID: { clientName: 'ANDROID', clientVersion: '19.44.38', osName: 'Android', osVersion: '11', androidSdkVersion: 30, hl: 'pt', gl: 'BR' },
      TVHTML5: { clientName: 'TVHTML5', clientVersion: '7.20240724.13.00', hl: 'pt', gl: 'BR' },
      WEB: { clientName: 'WEB', clientVersion: '2.20241201.00.00', hl: 'pt', gl: 'BR' }
    };
    return { context: { client: clients[client] || clients.WEB } };
  }
  function walkFind(o, key, out, depth) {
    if (!o || typeof o !== 'object' || depth > 14 || out.length > 4000) return;
    if (o[key]) out.push(o[key]);
    for (var k in o) if (o.hasOwnProperty(k)) walkFind(o[k], key, out, depth + 1);
  }
  function ytSearchAll(query, cb) {
    var tasks = [], i;
    function invTask(base) {
      return function (fin) {
        if (!hostOk(base)) { fin(null); return; }
        xhrT('GET', base + '/api/v1/search?q=' + encodeURIComponent(query) + '&type=video&region=BR',
          null, null, 7000, function (list) {
            var cands = [], j;
            for (j = 0; j < (list || []).length; j++) if (list[j].type === 'video' && !list[j].liveNow)
              cands.push({ videoId: list[j].videoId, title: list[j].title, author: list[j].author || '',
                duration: list[j].lengthSeconds || 0,
                img: list[j].videoThumbnails && list[j].videoThumbnails.length ? list[j].videoThumbnails[0].url : '',
                src: 'invidious', base: base });
            if (cands.length) fin(cands); else { hostBad(base); fin(null); }
          }, function () { hostBad(base); fin(null); });
      };
    }
    function pipedTask(base) {
      return function (fin) {
        if (!hostOk(base)) { fin(null); return; }
        xhrT('GET', base + '/search?q=' + encodeURIComponent(query) + '&filter=music_songs',
          null, null, 7000, function (d) {
            var items = (d && d.items) || [], cands = [], j, m;
            for (j = 0; j < items.length; j++) {
              m = /[?&]v=([\w-]{11})/.exec(items[j].url || '');
              if (m) cands.push({ videoId: m[1], title: items[j].title, author: items[j].uploaderName || '',
                duration: items[j].duration || 0, img: items[j].thumbnail || '', src: 'piped', base: base });
            }
            if (cands.length) fin(cands); else { hostBad(base); fin(null); }
          }, function () { hostBad(base); fin(null); });
      };
    }
    tasks.push(invTask(INV_FIXED[0]));
    tasks.push(pipedTask(PIPED[0]));
    tasks.push(function (fin) { /* Innertube search */
      var body = itContext('WEB'); body.query = query;
      innertube('search', body, 7000, function (d) {
        var vids = [], cands = [], j, v, title, dur;
        walkFind(d, 'videoRenderer', vids, 0);
        for (j = 0; j < vids.length; j++) {
          v = vids[j]; if (!v.videoId) continue;
          title = v.title && v.title.runs && v.title.runs[0] ? v.title.runs[0].text : '';
          dur = 0;
          if (v.lengthText && v.lengthText.simpleText) {
            var pp = v.lengthText.simpleText.split(':'), pi;
            for (pi = 0; pi < pp.length; pi++) dur = dur * 60 + (parseInt(pp[pi], 10) || 0);
          }
          cands.push({ videoId: v.videoId, title: title,
            author: v.ownerText && v.ownerText.runs && v.ownerText.runs[0] ? v.ownerText.runs[0].text : '',
            duration: dur, img: 'https://i.ytimg.com/vi/' + v.videoId + '/mqdefault.jpg',
            src: 'innertube', base: 'innertube' });
        }
        fin(cands.length ? cands : null);
      }, function () { fin(null); });
    });
    for (i = 1; i < PIPED.length; i++) tasks.push(pipedTask(PIPED[i]));
    for (i = 1; i < INV_FIXED.length; i++) tasks.push(invTask(INV_FIXED[i]));
    race(tasks, function (cands) { cb(cands || []); });
  }
  function ytSearch(query, item, cb) {
    ytSearchAll(query, function (cands) { cb(pickBest(cands, item)); });
  }
  /* AAC/m4a ONLY. Opus/WebM nesta TV sai mudo - nunca entra. */
  function pickAac(list, get) {
    var cap = prefs().quality * 1000, best = null, over = null, i, it;
    for (i = 0; i < list.length; i++) {
      it = get(list[i]); if (!it || !it.url) continue;
      if (it.bitrate <= cap && (!best || it.bitrate > best.bitrate)) best = it;
      if (it.bitrate > cap && (!over || it.bitrate < over.bitrate)) over = it;
    }
    return best || over;
  }
  function pickVideo(list, get) {
    var best = null, i, it;
    for (i = 0; i < list.length; i++) { it = get(list[i]); if (!it) continue;
      if (it.height && it.height <= 480 && (!best || it.height > best.height)) best = it; }
    return best ? best.url : '';
  }
  function streamInv(base, videoId, local, fin, exclude) {
    if (!hostOk(base) || (exclude && exclude[base + (local ? '|local' : '|direct')])) { fin(null); return; }
    xhrT('GET', base + '/api/v1/videos/' + videoId + '?region=BR' + (local ? '&local=true' : ''),
      null, null, 8000, function (d) {
        /* PROGRESSIVO primeiro: mp4 comum (itag18) que a TV 2017 toca.
           O adaptativo AAC vem fragmentado DASH e sai mudo/erro nela.
           Se o progressivo falhar, ele e excluido e o retry pega AAC. */
        var a = pickAac((d && d.formatStreams) || [], function (f) {
          if (exclude && exclude[base + '|itag' + f.itag]) return null;
          return f.url && (f.type || '').indexOf('video/mp4') === 0 ?
            { url: f.url, bitrate: 96000, progressive: true, itag: String(f.itag || '') } : null;
        });
        if (!a) a = pickAac((d && d.adaptiveFormats) || [], function (f) {
          if (exclude && exclude[base + '|itag' + f.itag]) return null;
          return f.url && (f.type || '').indexOf('audio/mp4') === 0 ?
            { url: f.url, bitrate: parseInt(f.bitrate, 10) || 0, itag: String(f.itag || '') } : null;
        });
        if (a) {
          a.videoUrl = pickVideo((d && d.adaptiveFormats) || [], function (f) {
            var m = /(\d+)x(\d+)/.exec(f.resolution || f.size || '');
            return f.url && (f.type || '').indexOf('video/mp4') === 0 && (f.type || '').indexOf('avc1') >= 0 ?
              { url: f.url, height: m ? +m[2] : 0 } : null;
          });
          a.host = base + (local ? '|local' : '|direct'); a.source = 'invidious' + (local ? ' (proxy)' : '') + (a.progressive ? ' progressivo' : ' AAC');
        } else hostBad(base);
        fin(a || null);
      }, function () { hostBad(base); fin(null); });
  }
  function streamPiped(base, videoId, fin, exclude) {
    if (!hostOk(base) || (exclude && exclude[base])) { fin(null); return; }
    xhrT('GET', base + '/streams/' + videoId, null, null, 8000, function (d) {
      var a = pickAac((d && d.videoStreams) || [], function (st) {
        if (exclude && exclude[base + '|itag' + st.itag]) return null;
        return st.url && st.videoOnly === false && /mp4/i.test(st.mimeType || st.format || '') ?
          { url: st.url, bitrate: 96000, progressive: true, itag: String(st.itag || '') } : null;
      });
      if (!a) a = pickAac((d && d.audioStreams) || [], function (st) {
        var mt = st.mimeType || '';
        if (exclude && exclude[base + '|itag' + st.itag]) return null;
        return st.url && (mt.indexOf('audio/mp4') === 0 || st.format === 'M4A') ?
          { url: st.url, bitrate: st.bitrate || 0, itag: String(st.itag || '') } : null;
      });
      if (a) {
        a.videoUrl = pickVideo((d && d.videoStreams) || [], function (st) {
          var h = parseInt(st.quality, 10) || st.height || 0;
          return st.url && st.videoOnly !== false && /mp4/i.test(st.mimeType || st.format || '') ?
            { url: st.url, height: h } : null;
        });
        a.host = base; a.source = 'piped' + (a.progressive ? ' progressivo' : ' AAC');
      } else hostBad(base);
      fin(a || null);
    }, function () { hostBad(base); fin(null); });
  }
  function streamInnertube(client, videoId, fin, exclude) {
    var key = 'innertube|' + client;
    if (exclude && exclude[key]) { fin(null); return; }
    var body = itContext(client); body.videoId = videoId;
    body.playbackContext = { contentPlaybackContext: { html5Preference: 'HTML5_PREF_WANTS' } };
    body.contentCheckOk = true; body.racyCheckOk = true;
    innertube('player', body, 8000, function (d) {
      var sd = (d && d.streamingData) || {};
      var a = pickAac(sd.formats || [], function (f) {
        if (exclude && exclude[key + '|itag' + f.itag]) return null;
        return f.url && (f.mimeType || '').indexOf('video/mp4') === 0 ?
          { url: f.url, bitrate: 96000, progressive: true, itag: String(f.itag || '') } : null;
      });
      if (!a) a = pickAac(sd.adaptiveFormats || [], function (f) {
        if (exclude && exclude[key + '|itag' + f.itag]) return null;
        return f.url && (f.mimeType || '').indexOf('audio/mp4') === 0 ?
          { url: f.url, bitrate: f.bitrate || f.averageBitrate || 0, itag: String(f.itag || '') } : null;
      });
      if (a) { a.host = key; a.source = 'youtube direto' + (a.progressive ? ' progressivo' : ' AAC'); a.videoUrl = ''; }
      fin(a || null);
    }, function () { fin(null); });
  }
  /* Stream por videoId: corrida entre TODAS as fontes vivas. */
  function ytStreamById(videoId, exclude, cb) {
    /* Prioridade na TV real: proxy local do Invidious (URL nao presa
       a IP) e Piped vivo primeiro. googlevideo DIRETO fora: a URL
       vem presa ao IP de quem resolveu (servidor do Invidious) e a
       TV recebe 403. Innertube e demais instancias sao reserva. */
    var preferred = [], fallback = [], i;
    preferred.push(function (fin) { streamInv(INV_FIXED[0], videoId, true, fin, exclude); });
    preferred.push(function (fin) { streamInv(INV_FIXED[1], videoId, true, fin, exclude); });
    fallback.push(function (fin) { streamPiped(PIPED[0], videoId, fin, exclude); });
    fallback.push(function (fin) { streamInnertube('ANDROID', videoId, fin, exclude); });
    fallback.push(function (fin) { streamInnertube('TVHTML5', videoId, fin, exclude); });
    fallback.push(function (fin) { streamInnertube('ANDROID_VR', videoId, fin, exclude); });
    fallback.push(function (fin) { streamInnertube('IOS', videoId, fin, exclude); });
    for (i = 1; i < PIPED.length; i++) (function (b) {
      fallback.push(function (fin) { streamPiped(b, videoId, fin, exclude); });
    })(PIPED[i]);
    for (i = 2; i < INV_FIXED.length; i++) (function (b) {
      fallback.push(function (fin) { streamInv(b, videoId, true, fin, exclude); });
    })(INV_FIXED[i]);
    raceDelayed(preferred, fallback, 2500, cb);
  }
  function ytStream(cand, cb) {
    ytStreamById(cand.videoId, null, function (st) {
      if (st) { st.videoId = cand.videoId; st.title = cand.title; }
      cb(st);
    });
  }
  /* Melhor candidato primeiro; se o stream falhar, proximo candidato
     na hora - sem testar 3 fontes em sequencia esperando qualidade. */
  function ytStreamBest(cands, item, cb, exclude) {
    var scored = [], i;
    for (i = 0; i < cands.length; i++) scored.push({ c: cands[i], s: scoreCand(cands[i], item) });
    scored.sort(function (x, y) { return y.s - x.s; });
    var seen = {}, top = [];
    for (i = 0; i < scored.length && top.length < 6; i++)
      if (!seen[scored[i].c.videoId] && !(exclude && exclude['vid|' + scored[i].c.videoId])) { seen[scored[i].c.videoId] = 1; top.push(scored[i].c); }
    if (!top.length) { cb(null); return; }
    var idx = 0;
    (function next() {
      if (idx >= top.length) { cb(null); return; }
      var cand = top[idx++];
      ytStreamById(cand.videoId, exclude, function (st) {
        if (st) { st.videoId = cand.videoId; st.title = cand.title; cb(st); }
        else next();
      });
    })();
  }
  /* ===== Playlists do YouTube (recomendado, sem login) ===== */
  function ytThumb(id) { return 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg'; }
  function ytPlaylists() {
    var raw = store('cafezeira_yt_playlists') || [], out = [], i, j, pl, tracks, t;
    for (i = 0; i < raw.length; i++) { pl = raw[i]; tracks = [];
      var rt = pl.tracks || [];
      for (j = 0; j < rt.length; j++) { t = rt[j];
        if (t && t.length !== undefined && typeof t !== 'object' || (t && Object.prototype.toString.call(t) === '[object Array]'))
          tracks.push({ kind: 'track', videoId: t[0], name: t[1], sub: t[2] || '', artist: t[2] || '',
            img: ytThumb(t[0]), duration: t[3] || 0 });
        else if (t) tracks.push(t);
      }
      out.push({ kind: 'ytplaylist', ytPlaylistId: pl.ytPlaylistId, name: pl.name, img: pl.img,
        sub: pl.sub, count: pl.count || tracks.length, total: pl.total || pl.count || tracks.length, tracks: tracks, complete: pl.complete });
    }
    return out;
  }
  function saveYtPlaylists(l) {
    /* Compacto: 3000+ faixas sem URL de capa repetida (deriva do id),
       senao estoura o armazenamento da TV e a playlist some. */
    var out = [], i, j, pl, tracks;
    var list = (l || []).slice(0, 50);
    for (i = 0; i < list.length; i++) { pl = list[i]; tracks = [];
      var rt = pl.tracks || [];
      for (j = 0; j < rt.length; j++)
        tracks.push([rt[j].videoId, rt[j].name, rt[j].sub || rt[j].artist || '', rt[j].duration || 0]);
      out.push({ ytPlaylistId: pl.ytPlaylistId, name: pl.name, img: pl.img, sub: pl.sub,
        count: pl.count || tracks.length, total: pl.total || pl.count || tracks.length, complete: pl.complete, tracks: tracks });
    }
    store('cafezeira_yt_playlists', out); homeCache = null;
  }
  function ytPlaylistParse(input) {
    var t = String(input || ''), out = [], seen = {}, m,
      re = /(?:[?&]list=|youtube\.com\/playlist\?list=|music\.youtube\.com\/playlist\?list=)([A-Za-z0-9_-]{12,64})/g;
    while ((m = re.exec(t))) if (!seen[m[1]]) { seen[m[1]] = 1; out.push(m[1]); }
    if (!out.length && /^[A-Za-z0-9_-]{12,64}$/.test(t.trim())) out.push(t.trim());
    return out;
  }
  function ytPlaylistFetch(id, cb) {
    /* Playlist COMPLETA: Innertube direto da TV paginando por
       continuacao (2000+), Invidious e Piped como reserva. Testado
       2026-12-23: Invidious viva devolve so ~202 sem continuacao
       (videoCount diz o total real) e Piped viva devolve 0 faixas -
       por isso o contador mostra X de Y e parcial e dito, nunca
       fingido completo. Fica com o resultado mais completo. */
    var best = null, MAXPAGES = 60, finished = false;
    function finish(pl) {
      if (finished) return;
      if (pl && (!best || pl.tracks.length > best.tracks.length)) best = pl;
      finished = true; cb(best);
    }
    function consider(pl, nextFn) {
      if (pl && pl.tracks.length) {
        if (!best || pl.tracks.length > best.tracks.length) best = pl;
        if (pl.complete) { finish(pl); return; }
      }
      nextFn();
    }
    function mkPl(name, img, tracks, total) {
      var complete = total ? tracks.length >= total : tracks.length > 202;
      return { kind: 'ytplaylist', ytPlaylistId: id, name: name || 'Playlist do YouTube',
        img: img || (tracks[0] && tracks[0].img) || '',
        sub: 'Playlist · YouTube · ' + tracks.length + (total && total > tracks.length ? ' de ' + total : '') +
          ' músicas' + (complete ? '' : ' (parcial: a fonte cortou)'),
        count: tracks.length, total: total || tracks.length, tracks: tracks, complete: complete };
    }
    /* 1) Innertube browse + continuacao */
    (function tryInnertube() {
      var tracks = [], seen = {}, name = '', pages = 0, seenTok = {};
      function addFrom(d) {
        var rends = [], i, v, title, dur, added = 0;
        walkFind(d, 'playlistVideoRenderer', rends, 0);
        for (i = 0; i < rends.length; i++) {
          v = rends[i]; if (!v.videoId || seen[v.videoId]) continue;
          seen[v.videoId] = 1;
          title = v.title && v.title.runs && v.title.runs[0] ? v.title.runs[0].text : '';
          dur = parseInt(v.lengthSeconds, 10) || 0;
          tracks.push({ kind: 'track', videoId: v.videoId, name: title,
            sub: v.shortBylineText && v.shortBylineText.runs && v.shortBylineText.runs[0] ?
              v.shortBylineText.runs[0].text : '',
            artist: v.shortBylineText && v.shortBylineText.runs && v.shortBylineText.runs[0] ?
              v.shortBylineText.runs[0].text : '',
            img: ytThumb(v.videoId), duration: dur * 1000 }); added++;
        }
        var titles = []; walkFind(d, 'playlistSidebarPrimaryInfoRenderer', titles, 0);
        if (titles.length && titles[0].title && titles[0].title.runs && titles[0].title.runs[0])
          name = titles[0].title.runs[0].text;
        return added;
      }
      function contToken(d) {
        var items = [], i, tok = '';
        walkFind(d, 'continuationItemRenderer', items, 0);
        for (i = 0; i < items.length; i++) {
          var ep = items[i].continuationEndpoint;
          if (ep && ep.continuationCommand && ep.continuationCommand.token)
            tok = ep.continuationCommand.token;
        }
        return tok;
      }
      function page(body) {
        pages++;
        innertube('browse', body, 12000, function (d) {
          var added = addFrom(d), tok = contToken(d);
          if (pages % 5 === 0) logEvent('sync', 'Playlist do YouTube: ' + tracks.length + ' músicas puxadas…');
          if (tok && !seenTok[tok] && pages < MAXPAGES && added) {
            seenTok[tok] = 1;
            var b = itContext('WEB'); b.continuation = tok; page(b); return;
          }
          consider(tracks.length ? mkPl(name, '', tracks, tok ? tracks.length + 1 : tracks.length) : null, tryInv);
        }, function () {
          consider(tracks.length ? mkPl(name, '', tracks, tracks.length + 1) : null, tryInv);
        });
      }
      var body = itContext('WEB'); body.browseId = 'VL' + id; page(body);
    })();
    /* 2) Invidious (viva primeiro) com total real */
    function tryInv() {
      var ii = 0;
      (function next() {
        if (ii >= INV_FIXED.length) { tryPiped(); return; }
        var base = INV_FIXED[ii++];
        if (!hostOk(base)) { next(); return; }
        var tracks = [], name = '', img = '', total = 0, pages = 0, seenTok = {};
        function addPage(d) {
          var vids = (d && d.videos) || [], i, added = 0;
          if (d && d.title) name = d.title;
          if (d && d.playlistThumbnail) img = d.playlistThumbnail;
          if (d && d.videoCount) total = d.videoCount;
          for (i = 0; i < vids.length; i++) if (vids[i].videoId) {
            tracks.push({ kind: 'track', videoId: vids[i].videoId, name: vids[i].title,
              sub: vids[i].author || '', artist: vids[i].author || '',
              img: ytThumb(vids[i].videoId), duration: (vids[i].lengthSeconds || 0) * 1000 }); added++;
          }
          return added;
        }
        (function page(tok) {
          if ((pages && !tok) || (tok && seenTok[tok]) || pages >= MAXPAGES) {
            consider(tracks.length ? mkPl(name, img, tracks, total) : null, next); return;
          }
          if (tok) seenTok[tok] = 1;
          pages++;
          xhrT('GET', base + '/api/v1/playlists/' + encodeURIComponent(id) + '?region=BR' +
            (tok ? '&continuation=' + encodeURIComponent(tok) : ''), null, null, 15000, function (d) {
            var added = addPage(d);
            if (!added && !(d && d.continuation)) { page(null); return; }
            page(d && d.continuation);
          }, function () { hostBad(base); page(null); });
        })('');
      })();
    }
    /* 3) Piped */
    var pi = 0;
    function tryPiped() {
      if (pi >= PIPED.length) { finish(best); return; }
      var base = PIPED[pi++];
      if (!hostOk(base)) { tryPiped(); return; }
      var tracks = [], name = '', img = '', total = 0, pages = 0, seenTok = {};
      function addPage(d) {
        var rel = (d && d.relatedStreams) || [], i, mm, added = 0;
        if (d && d.name) name = d.name;
        if (d && d.thumbnailUrl) img = d.thumbnailUrl;
        if (d && d.videos) total = d.videos;
        for (i = 0; i < rel.length; i++) {
          mm = /[?&]v=([\w-]{11})/.exec(rel[i].url || '');
          if (mm) { tracks.push({ kind: 'track', videoId: mm[1], name: rel[i].title,
            sub: rel[i].uploaderName || '', artist: rel[i].uploaderName || '',
            img: ytThumb(mm[1]), duration: (rel[i].duration || 0) * 1000 }); added++; }
        }
        return added;
      }
      function nextPage(tok) {
        if (!tok || seenTok[tok] || pages >= MAXPAGES) {
          consider(tracks.length ? mkPl(name, img, tracks, total) : null, tryPiped); return;
        }
        seenTok[tok] = 1; pages++;
        xhrT('GET', base + '/nextpage/playlists/' + encodeURIComponent(id) +
          '?nextpage=' + encodeURIComponent(tok), null, null, 12000, function (d) {
          addPage(d); nextPage(d && d.nextpage);
        }, function () { nextPage(null); });
      }
      xhrT('GET', base + '/playlists/' + encodeURIComponent(id), null, null, 12000, function (d) {
        if (!addPage(d) && !(d && d.nextpage)) { tryPiped(); return; }
        nextPage(d && d.nextpage);
      }, function () { hostBad(base); tryPiped(); });
    }
  }
  function importYtPlaylists(ids, done) {
    var i = 0, added = 0;
    (function next() {
      if (i >= ids.length) { if (done) done(added); return; }
      ytPlaylistFetch(ids[i++], function (pl) {
        if (pl) {
          var list = ytPlaylists().filter(function (x) { return x.ytPlaylistId !== pl.ytPlaylistId; });
          list.unshift(pl); saveYtPlaylists(list); added++;
          logEvent('sync', 'Playlist do YouTube puxada COMPLETA: ' + pl.name + ' (' + pl.count + ' músicas' + (pl.complete ? '' : ', parcial - instancia cortou') + ')');
        }
        next();
      });
    })();
  }
  /* Login = puxar TUDO sozinho: Spotify (API se liberada), publicas
     salvas e YouTube salvas, sem apertar mais nada. Honesto: sem
     Premium do dono a API do Spotify bloqueia privadas/curtidas;
     YouTube nao tem login aqui, entao puxa as salvas + populares. */
  function autoPullAllPlaylists(why) {
    logEvent('sync', 'Puxando playlists automaticamente (' + (why || 'login') + '): Spotify + YouTube…');
    if (spConnected()) syncSpotify(true);
    var profId = spProfile().userId || sp().userId || '';
    if (profId && !spProfile().userId) store('cafezeira_sp_profile', { userId: profId, at: 0, count: 0, total: 0 });
    if (!profId && spConnected()) logEvent('sync', 'Perfil publico: ainda nao sei seu link de perfil · cole uma vez pelo QR em Biblioteca > Puxar sem Premium e eu puxo todas as publicas sozinho');
    refreshPublicPlaylists(function (n) { if (n) logEvent('sync', n + ' playlist(s) publica(s) do Spotify atualizada(s)'); });
    var ids = ytPlaylists().map(function (x) { return x.ytPlaylistId; }).filter(Boolean);
    if (ids.length) importYtPlaylists(ids, function (n) {
      logEvent('sync', n + ' playlist(s) do YouTube atualizada(s) automaticamente');
      rerenderPreservingFocus();
    });
    fetchYtPlaylistsPopular();
  }
  function openYtPlaylist(pl) {
    stopPoll(); tab = 'library'; renderTabs();
    if (pl.tracks && pl.tracks.length) {
      renderTrackList(pl.name, pl.tracks, 'ytpl-' + pl.ytPlaylistId, pl.sub || 'playlist do YouTube · sem anúncio');
      /* atualiza em segundo plano p/ pegar faixas novas */
      ytPlaylistFetch(pl.ytPlaylistId, function (fresh) {
        if (fresh && fresh.tracks.length) {
          var list = ytPlaylists(), found = false, i;
          for (i = 0; i < list.length; i++) if (list[i].ytPlaylistId === fresh.ytPlaylistId) { list[i] = fresh; found = true; }
          if (found) saveYtPlaylists(list);
        }
      });
      return;
    }
    page.innerHTML = '<div class="greet">' + esc(pl.name) + '</div><div class="loading">Puxando playlist do YouTube…</div>';
    focusFirst('.tab.active');
    ytPlaylistFetch(pl.ytPlaylistId, function (fresh) {
      if (fresh) {
        var list = ytPlaylists(), found = false, i;
        for (i = 0; i < list.length; i++) if (list[i].ytPlaylistId === fresh.ytPlaylistId) { list[i] = fresh; found = true; }
        if (!found) list.unshift(fresh);
        saveYtPlaylists(list);
        renderTrackList(fresh.name, fresh.tracks, 'ytpl-' + fresh.ytPlaylistId, pl.sub || 'playlist do YouTube · sem anúncio');
      } else {
        page.innerHTML = '<div class="greet">' + esc(pl.name) + '</div><div class="empty">Não consegui puxar essa playlist agora. Tente de novo daqui a pouco.</div>' +
          '<div class="setrow foc" data-act="tab" data-id="library"><div class="t">Voltar à Biblioteca</div></div>';
        focusFirst('.setrow');
      }
    });
  }
  var ytPlPopularCache = null, ytPlPopularLoading = false;
  function ytPlaylistsPopularHtml() {
    if (ytPlPopularCache) return ytPlPopularCache;
    return '<div id="yt-pl-popular"><div class="shelf"><div class="shelf-title">Playlists do YouTube · populares</div>' +
      '<div class="loading">Carregando playlists…</div></div></div>';
  }
  function fetchYtPlaylistsPopular() {
    if (ytPlPopularCache || ytPlPopularLoading || !ext().yt) return;
    ytPlPopularLoading = true;
    var pi = 0;
    (function tryPiped() {
      if (pi >= PIPED.length) { ytPlPopularLoading = false; return; }
      var pbase = PIPED[pi++]; if (!hostOk(pbase)) { tryPiped(); return; } xhrT('GET', pbase + '/search?q=' + encodeURIComponent('top brasil mais tocadas playlist') + '&filter=playlists', null, null, 7000, function (d) {
        var items = (d && d.items) || [], out = [], i, m;
        for (i = 0; i < items.length && out.length < 12; i++) {
          m = /[?&]list=([A-Za-z0-9_-]{12,64})/.exec(items[i].url || '');
          if (m) out.push({ kind: 'ytplaylist', ytPlaylistId: m[1], name: items[i].name || items[i].title || 'Playlist do YouTube',
            img: items[i].thumbnail || '', sub: 'Playlist · YouTube' + (items[i].videos ? ' · ' + items[i].videos + ' músicas' : '') });
        }
        ytPlPopularLoading = false;
        if (!out.length) { tryPiped(); return; }
        ytPlPopularCache = shelfHtml('Playlists do YouTube · populares (recomendado)', out, 'yt-pl-pop');
        var els = document.querySelectorAll('#yt-pl-popular'), k;
        for (k = 0; k < els.length; k++) els[k].innerHTML = ytPlPopularCache;
        if (els.length) refocusIfLost();
        logEvent('app', 'Playlists populares do YouTube carregadas (' + out.length + ')');
      }, tryPiped);
    })();
  }
  function resolveTrack(item, cb, exclude) {
    var cache = store('cafezeira_ytcache') || {};
    function done(st) {
      if (!st) { cb(null); return; }
      if (item.spotifyId) { cache[item.spotifyId] = st.videoId; store('cafezeira_ytcache', cache); }
      logEvent('player', 'Fonte: ' + (st.source || 'youtube') + ' · ' + Math.round(st.bitrate / 1000) +
        ' kbps AAC' + (st.bitrate < 300000 ? ' (a fonte não entrega 320 nesta faixa)' : ''));
      cb(st);
    }
    var cachedId = item.videoId || (item.spotifyId && cache[item.spotifyId]);
    if (cachedId && exclude && exclude['vid|' + cachedId]) cachedId = null;
    if (cachedId) {
      ytStreamById(cachedId, exclude, function (st) {
        if (st) { st.videoId = cachedId; st.title = item.name; done(st); return; }
        search();
      });
      return;
    }
    search();
    function search() {
      var query = ((item.artist || item.sub || '') + ' ' + item.name + ' official audio').replace(/\s+/g, ' ');
      ytSearchAll(query, function (cands) {
        if (!cands.length) {
          ytSearchAll(((item.artist || '') + ' ' + item.name).replace(/\s+/g, ' '), function (c2) {
            if (!c2.length) { cb(null); return; }
            ytStreamBest(c2, item, done, exclude);
          });
          return;
        }
        ytStreamBest(cands, item, done, exclude);
      });
    }
  }
  function fetchLyrics(item) {
    lyricsText = ''; lyricsLines = [];
    if (!ext().lyrics || item.kind === 'radio') return;
    function apply(d) {
        if (current !== item || !d) return;
        lyricsLines = [];
        if (d.syncedLyrics) {
          var lines = String(d.syncedLyrics).split('\n'), i, m;
          for (i = 0; i < lines.length; i++) {
            m = /^\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$/.exec(lines[i]);
            if (m) lyricsLines.push({ t: (+m[1]) * 60 + (+m[2]), text: m[3] });
          }
        }
        lyricsText = d.plainLyrics || lyricsLines.map(function (l) { return l.text; }).join('\n');
        if ((lyricsText || lyricsLines.length) && tab === 'now' && panelMode === 'lyrics') renderNow();
    }
    var q = 'artist_name=' + encodeURIComponent(item.artist || item.sub || '') +
      '&track_name=' + encodeURIComponent(item.name) +
      (item.album ? '&album_name=' + encodeURIComponent(item.album) : '') +
      (item.duration ? '&duration=' + Math.round(item.duration / 1000) : '');
    xhr('https://lrclib.net/api/get?' + q, function (d) {
      if (d && (d.syncedLyrics || d.plainLyrics)) { apply(d); return; }
      xhr('https://lrclib.net/api/search?' + q, function (list) {
        if (list && list.length) apply(list[0]);
      }, function () {});
    }, function () {
      xhr('https://lrclib.net/api/search?track_name=' + encodeURIComponent(item.name) +
          '&artist_name=' + encodeURIComponent(item.artist || item.sub || ''),
        function (list) { if (list && list.length) apply(list[0]); }, function () {});
    });
  }

  /* ================= auto-atualizacao (manifest no Pages) =================
     Igual ao Revera: aviso quando ha versao nova + botao Atualizar.
     O manifest update.json mora no GitHub Pages; ao atualizar, a TV
     baixa o JS/CSS novos da vitrine, valida versao/origem/hash, guarda
     no armazenamento local e aplica sozinha ao reiniciar -- sem baixar
     outro .wgt na mao. Pacote completo (.wgt) so quando o manifest
     marcar requiresWgt (icone/config novos): ai mostra QR/link, porque
     instalar pacote na Tizen exige PC/sdb, o app nao se instala. */
  function cmpVer(a, b) {
    var pa = String(a || '0').split('.'), pb = String(b || '0').split('.'), i, x, y;
    for (i = 0; i < 3; i++) { x = parseInt(pa[i], 10) || 0; y = parseInt(pb[i], 10) || 0;
      if (x !== y) return x > y ? 1 : -1; }
    return 0;
  }
  function effectiveVersion() {
    var o = store('cafezeira_ota');
    return (o && o.version && cmpVer(o.version, APP_VERSION) > 0) ? o.version : APP_VERSION;
  }
  function sha256HexUtf8(text) {
    var bin = sha256(unescape(encodeURIComponent(text))), out = '', i;
    for (i = 0; i < bin.length; i++) out += ('0' + bin.charCodeAt(i).toString(16)).slice(-2);
    return out;
  }
  /* Conferencia do arquivo baixado: o mesmo arquivo pode chegar com
     BOM ou quebra de linha CRLF dependendo da vitrine/espelho; o hash
     tem que conferir em qualquer dessas formas, senao dava o erro
     'arquivo nao passou na conferencia' com o arquivo certo. */
  function hashOk(text, expected) {
    if (!expected) return true;
    var t = String(text || '');
    if (sha256HexUtf8(t) === expected) return true;
    var n = t.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    if (n !== t && sha256HexUtf8(n) === expected) return true;
    logEvent('erro', 'Conferencia: esperado ' + String(expected).slice(0, 12) + '…, recebido ' + sha256HexUtf8(n).slice(0, 12) + '… (' + n.length + ' caracteres)');
    return false;
  }
  function renderUpdateBanner() {
    var el = document.getElementById('updatebanner'); if (!el) return;
    if (updateApplying) return; /* baixando: popup fica como esta, travado */
    var dismissed = store('cafezeira_update_dismissed');
    if (!updateInfo || cmpVer(updateInfo.version, effectiveVersion()) <= 0 || dismissed === updateInfo.version) {
      el.innerHTML = ''; el.className = 'hidden'; el.style.cssText = ''; return;
    }
    el.className = '';
    /* Estilo inline: garante popup no CENTRO gigante mesmo se o CSS
       guardado na TV for antigo (banner de baixo). */
    el.style.cssText = 'position:fixed;left:0;right:0;top:0;bottom:0;z-index:999;' +
      'background:rgba(0,0,0,.88);display:block;padding:0;margin:0;border:none';
    var notes = updateInfo.notes ? String(updateInfo.notes) : '';
    if (notes.length > 240) notes = notes.slice(0, 240) + '…';
    el.innerHTML = '<div class="ub-card" style="position:absolute;left:50%;top:50%;width:1420px;' +
      'margin-left:-710px;margin-top:-430px;background:#12060a;border:8px solid #FF3B30;' +
      'border-radius:40px;padding:52px 80px 46px;text-align:center;' +
      'box-shadow:0 0 0 6px rgba(255,59,48,.35),0 50px 140px rgba(0,0,0,.95)">' +
      '<div class="ub-k" style="font-size:64px;font-weight:900;letter-spacing:3px;color:#FF3B30">⚠️ IMPORTANTE!</div>' +
      '<div class="ub-t">Atualize o Cafezeira agora</div>' +
      '<div class="ub-v">Nova versão <b>v' + esc(updateInfo.version) + '</b> chegou!</div>' +
      '<div class="ub-s">Atualize pra não perder as correções e novidades.<br>' +
      'Leva poucos segundos e <b>não apaga nada</b>: suas playlists,<br>' +
      'configurações e login ficam do jeitinho que estão.</div>' +
      (notes ? '<div class="ub-notes">' + esc(notes) + '</div>' : '') +
      '<div class="ub-actions">' +
      '<span class="ub-btn foc" data-act="update-now">⬆️ Atualizar agora</span>' +
      '<span class="ub-x foc" data-act="update-dismiss">Depois</span></div>' +
      '<div class="ub-hint">Aperte <b>OK</b> no controle para atualizar</div></div>';
    /* Foco ja nasce no Atualizar: OK direto, sem descer ate la. */
    var ub = el.querySelector('.ub-btn'); if (ub) setFocus(ub);
  }
  function checkUpdate(manual) {
    xhrFast(UPDATE_URL + '?v=' + Date.now(), 8000, function (m) {
      if (m && m.version && cmpVer(m.version, effectiveVersion()) > 0) {
        updateInfo = m; updateMsg = ''; logEvent('update', 'Nova versão encontrada: v' + m.version + ' · aperte Atualizar');
        renderUpdateBanner();
        if (manual && tab === 'settings') renderSettings();
      } else {
        updateInfo = null; renderUpdateBanner();
        if (manual) { updateMsg = 'Você já está na versão mais nova (v' + effectiveVersion() + ').'; if (tab === 'settings') renderSettings(); }
      }
    }, function () {
      if (!manual) { setTimeout(function () { checkUpdate(false); }, 60000); return; }
      updateMsg = 'Não consegui verificar atualização agora (sem resposta da vitrine).';
      logEvent('erro', updateMsg); if (tab === 'settings') renderSettings();
    });
  }
  function normText(t) { return String(t || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n'); }
  function updatePopupMsg(txt) {
    var el = document.getElementById('updatebanner');
    if (!el || !updatePopupOpen()) return;
    var hint = el.querySelector('.ub-hint'); if (hint) hint.innerHTML = esc(txt);
    var btn = el.querySelector('.ub-btn'); if (btn) btn.innerHTML = '⏳ Baixando… não aperte nada';
    var x = el.querySelector('.ub-x'); if (x) x.style.display = 'none';
  }
  function applyUpdate() {
    if (updateApplying) return; /* OK repetido nao faz nada */
    if (!updateInfo) { checkUpdate(true); return; }
    var m = updateInfo;
    if (m.requiresWgt) {
      /* Fecha o popup ANTES de trocar de tela, senao ele fica modal
         por cima da tela do pacote e prende o foco. */
      updateInfo = null; renderUpdateBanner(); renderUpdateWgt(m); return;
    }
    updateApplying = true; exitArmAt = 0;
    var codeUrls = [m.codeUrl || 'https://cafezl.github.io/cafezeira/app/js/app.js',
      m.codeUrl2 || 'https://raw.githubusercontent.com/cafezl/cafezeira/main/app/js/app.js'];
    var cssUrls = [m.cssUrl || 'https://cafezl.github.io/cafezeira/app/css/style.css',
      m.cssUrl2 || 'https://raw.githubusercontent.com/cafezl/cafezeira/main/app/css/style.css'];
    var okOrigin = function (u) {
      return u.indexOf('https://cafezl.github.io/cafezeira/') === 0 ||
        u.indexOf('https://raw.githubusercontent.com/cafezl/cafezeira/') === 0;
    };
    if (!okOrigin(codeUrls[0]) || !okOrigin(cssUrls[0])) {
      updateApplying = false; updateMsg = 'Atualização recusada: endereço fora da vitrine oficial.'; updatePopupMsg(updateMsg); if (tab === 'settings') renderSettings(); return;
    }
    updateMsg = 'Baixando atualização v' + m.version + '… não aperte nada, o Cafezeira reinicia sozinho.'; logEvent('update', updateMsg); updatePopupMsg(updateMsg);
    if (tab === 'settings') renderSettings(); else syncBadge(updateMsg);
    /* Retry com anti-cache + espelho: o Pages as vezes atrasa e entrega
       o arquivo velho, o que dava 'atualizacao nao aplicada'. Agora
       tenta de novo sozinho (ate 4x por arquivo) antes de desistir. */
    function fetchValid(urls, attempt, valid, done, giveUp) {
      var url = urls[Math.min(attempt, urls.length - 1)];
      xhr2('GET', url + '?v=' + Date.now() + '-' + attempt, null, null, function (d, st, txt) {
        txt = normText(txt);
        if (valid(txt)) { done(txt); return; }
        if (attempt < 3) {
          logEvent('update', 'Arquivo da atualização ainda não chegou (tentativa ' + (attempt + 2) + ' de 4)…');
          setTimeout(function () { fetchValid(urls, attempt + 1, valid, done, giveUp); }, 2500);
        } else giveUp();
      }, function () {
        if (attempt < 3) setTimeout(function () { fetchValid(urls, attempt + 1, valid, done, giveUp); }, 2500);
        else giveUp();
      });
    }
    fetchValid(codeUrls, 0, function (code) {
      return code.length > 10000 && code.indexOf('Cafezeira Tizen v' + m.version) >= 0 &&
        hashOk(code, m.codeSha256);
    }, function (code) {
      try { new Function(code); } catch (e) {
        updateApplying = false; updateMsg = 'Atualização não aplicada: arquivo novo não passou na conferência.';
        logEvent('erro', updateMsg); updatePopupMsg(updateMsg + ' Aperte OK para tentar de novo ou Voltar para fechar.'); if (tab === 'settings') renderSettings(); return;
      }
      fetchValid(cssUrls, 0, function (css) {
        return css.length > 1000 && hashOk(css, m.cssSha256);
      }, function (css) {
        store('cafezeira_ota', { version: m.version, js: code, css: css, at: Date.now() });
        updateMsg = 'Atualizado para v' + m.version + '! Reiniciando o Cafezeira…'; logEvent('update', updateMsg);
        syncBadge(updateMsg); updatePopupMsg(updateMsg);
        if (tab === 'settings') renderSettings();
        setTimeout(function () { try { location.reload(); } catch (e) {} }, 1500);
      }, function () {
        updateApplying = false; updateMsg = 'Não consegui baixar o visual da atualização. Tente de novo em 1 minuto.';
        logEvent('erro', updateMsg); updatePopupMsg(updateMsg + ' Aperte OK para tentar de novo ou Voltar para fechar.'); if (tab === 'settings') renderSettings();
      });
    }, function () {
      updateApplying = false; updateMsg = 'Atualização ainda não chegou na vitrine. Tente de novo em 1 minuto.';
      logEvent('erro', updateMsg); updatePopupMsg(updateMsg + ' Aperte OK para tentar de novo ou Voltar para fechar.'); if (tab === 'settings') renderSettings();
    });
  }
  function renderUpdateWgt(m) {
    stopPoll(); tab = 'settings'; renderTabs(); backFn = function () { go('settings'); };
    var url = m.wgtUrl || 'https://cafezl.github.io/cafezeira/';
    page.innerHTML = '<div class="greet">Atualizar para v' + esc(m.version) + '</div>' +
      '<div class="about">Esta versão muda o pacote inteiro (ícone/configuração), então precisa instalar o <b>.wgt</b> uma vez pelo PC, igual à primeira instalação — a Tizen não deixa o app se instalar sozinho.<br><br>' +
      'Aponte o celular para o QR ou abra no PC:<br><b>' + esc(url) + '</b><br><br>' +
      'Baixe o <b>Cafezeira-Tizen-v' + esc(m.version) + '.wgt</b> (pacote completo, tudo dentro), ' +
      'ponha na pasta TIZEM TV e rode no CMD, um comando por vez:<br>' +
      '<b>mkdir cafezeira-app</b><br><b>tar -xf Cafezeira-Tizen-v' + esc(m.version) + '.wgt -C cafezeira-app</b><br>' +
      '<b>tizen package -t wgt -s cafezinho-tizem -- cafezeira-app</b><br>' +
      '<b>copy cafezeira-app\\Cafezeira.wgt Cafezeira-assinado.wgt</b><br>' +
      '<b>tizen install -n Cafezeira-assinado.wgt -t UN50MU6100</b></div>' +
      '<div class="pair"><div class="pair-qr">' + qrImg(url, 320) + '</div></div>' +
      '<div class="setrow foc" data-act="tab" data-id="settings"><div class="t">Voltar</div></div>';
    focusFirst('.setrow');
  }

  /* ================= telas ================= */
  function heroHtml() {
    var feat = current || recents()[0] || favs()[0] || null;
    var img = feat && feat.img ? '<img class="hero-img" src="' + esc(feat.img) + '" onerror="this.style.display=\'none\'">' : '';
    return '<div class="hero" style="background:#000">' + img +
      '<div class="hero-txt"><div class="hero-k">☕ Cafezeira</div>' +
      '<div class="hero-t">' + esc(feat ? feat.name : 'Sua música na TV, sem esperar') + '</div>' +
      '<div class="hero-s">' + esc(feat ? (feat.sub || '') : 'Spotify, YouTube, rádio ao vivo e letras — direto nesta TV') + '</div></div></div>';
  }
  function skeletonHtml() {
    if (prefs().eco) return '<div class="loading">Carregando prateleiras…</div>';
    var h = '<div class="shelf"><div class="shelf-title">Carregando…</div><div class="row">', i;
    for (i = 0; i < 6; i++) h += '<div class="skel"><div class="skel-cover"></div><div class="skel-line"></div><div class="skel-line short"></div></div>';
    return h + '</div></div>';
  }
  function homeFallbackHtml() { return ''; } /* 'Comece por aqui' removido a pedido */
  function sideRowHtml(it, idx, listId, actName) {
    return '<div class="side-row foc" data-act="' + actName + '" data-list="' + listId + '" data-idx="' + idx + '">' +
      (it.img ? '<img class="side-img" src="' + esc(it.img) + '" onerror="this.style.display=\'none\'">'
              : '<span class="side-img side-ph" style="' + seedGrad(it.name) + '">&#9835;</span>') +
      '<span class="side-main"><span class="side-name">' + esc(it.name) + '</span>' +
      '<small>' + esc(it.sub || 'Playlist') + '</small></span></div>';
  }
  function sideLibHtml() {
    var c = spCache(), h = '<aside class="side-lib"><div class="side-head">' +
      '<span class="side-title">Sua Biblioteca</span><span class="side-create foc" data-act="local-list">+ Criar</span></div>' +
      '<div class="side-chips"><span class="side-chip foc" data-act="tab" data-id="library">Playlists</span>' +
      '<span class="side-chip foc" data-act="tab" data-id="library">Artistas</span>' +
      '<span class="side-chip foc" data-act="tab" data-id="library">Álbuns</span></div>' +
      '<div class="side-recents"><span>Recentes</span><span class="side-recents-ico">☰</span></div>';
    if (spConnected() && c.liked && c.liked.length)
      h += '<div class="side-row foc" data-act="side-liked"><span class="side-img side-liked">&#9829;</span>' +
        '<span class="side-main"><span class="side-name">Músicas Curtidas</span><small>Playlist · ' + c.liked.length + (c.likedTotal && c.likedTotal > c.liked.length ? ' de ' + c.likedTotal : '') + ' músicas</small></span></div>';
    var pls = (c.playlists || []).concat(publicPlaylists());
    lists['side-pl'] = pls;
    var shown = Math.min(pls.length, 5);
    for (var i = 0; i < shown; i++) h += sideRowHtml(pls[i], i, 'side-pl', 'open-playlist');
    var ytpls = ytPlaylists();
    lists['side-ytpl'] = ytpls;
    for (var yi = 0; yi < ytpls.length && shown + yi < 5; yi++) h += sideRowHtml(ytpls[yi], yi, 'side-ytpl', 'open-yt-playlist');
    var sideArtists = (c.artists || []).concat(c.topArtists || []);
    lists['side-artists'] = sideArtists;
    for (var ai = 0; ai < Math.min(sideArtists.length, 2); ai++) h += sideRowHtml(sideArtists[ai], ai, 'side-artists', 'open-artist');
    var sideAlbums = c.albums || [];
    lists['side-albums'] = sideAlbums;
    for (var ali = 0; ali < Math.min(sideAlbums.length, 2); ali++) h += sideRowHtml(sideAlbums[ali], ali, 'side-albums', 'open-album');
    var locals = localPlaylists();
    for (var j = 0; j < Math.min(locals.length, 2); j++)
      h += '<div class="side-row foc" data-act="local-open" data-idx="' + j + '"><span class="side-img side-ph" style="' + seedGrad(locals[j].name) + '">&#9835;</span>' +
        '<span class="side-main"><span class="side-name">' + esc(locals[j].name) + '</span><small>Playlist · nesta TV</small></span></div>';
    if (favs().length)
      h += '<div class="side-row foc" data-act="tab" data-id="library"><span class="side-img side-liked">&#9829;</span>' +
        '<span class="side-main"><span class="side-name">Favoritos</span><small>Playlist · ' + favs().length + ' músicas</small></span></div>';
    if (downloads().length)
      h += '<div class="side-row foc" data-act="tab" data-id="library"><span class="side-img side-ph">&#11015;</span>' +
        '<span class="side-main"><span class="side-name">Downloads</span><small>' + downloads().length + ' salvas nesta TV</small></span></div>';
    if (!pls.length && !ytpls.length && !locals.length)
      h += '<div class="side-empty">Suas playlists aparecem aqui.<br>Recomendado: YouTube, sem login. Ou puxe uma pública do Spotify.</div>';
    h += '<div class="side-connect foc" data-act="yt-pl-add">+ Playlist do YouTube ★</div>';
    h += sideFillHtml();
    return h + '</aside>';
  }
  function sideFillHtml() {
    /* Preenche a parede preta da esquerda: tocando agora / recentes,
       atalhos, status e ultimos registros (monitor do log). */
    var feat = current || recents()[0] || favs()[0] || null;
    var h = '<div class="side-fill">';
    if (feat) {
      h += '<div class="side-now foc" data-act="tab" data-id="now">' +
        (feat.img ? '<img class="side-now-img" src="' + esc(bigImg(feat)) + '" onerror="this.style.display=\'none\'">'
                  : '<span class="side-now-img side-ph" style="' + seedGrad(feat.name) + '">&#9835;</span>') +
        '<span class="side-now-k">' + (current ? '▶ Tocando agora' : 'Voltar a ouvir') + '</span>' +
        '<span class="side-now-name">' + esc(feat.name) + '</span>' +
        '<small>' + esc(feat.sub || feat.artist || '') + '</small></div>';
    } else {
      h += '<div class="side-now foc" data-act="tab" data-id="search">' +
        '<span class="side-now-img side-ph" style="' + seedGrad('Cafezeira') + '">&#9749;</span>' +
        '<span class="side-now-k">Cafezeira</span>' +
        '<span class="side-now-name">Sua música na TV</span>' +
        '<small>Buscar e tocar sem anúncio</small></div>';
    }
    var rec = recents(), i, covers = '';
    for (i = 0; i < rec.length && i < 4; i++)
      if (coverFor(rec[i])) covers += '<img class="side-cov" src="' + esc(coverFor(rec[i])) + '" onerror="this.style.display=\'none\'">';
    if (covers) h += '<div class="side-covers">' + covers + '</div>';
    h += '<div class="side-short">' +
      '<span class="side-chip foc" data-act="tab" data-id="search">Buscar</span>' +
      '<span class="side-chip foc" data-act="tab" data-id="library">Biblioteca</span>' +
      '<span class="side-chip foc" data-act="tab" data-id="ext">Extensões</span>' +
      '<span class="side-chip foc" data-act="tab" data-id="settings">Configurações</span></div>';
    var err = lastErrorLog();
    h += '<div class="side-status foc" data-act="tab" data-id="settings">' +
      '<span class="side-status-t">' + (err ? '⚠️ Último erro no Registro' : '✓ Tudo certo por aqui') + '</span>' +
      '<small>' + esc(err ? (logTime(err.at) + ' · ' + err.msg) : 'Sem erros registrados · v' + effectiveVersion()) + '</small></div>';
    h += '<div class="side-log">' + logHtml(4) + '</div>';
    return h + '</div>';
  }

  function dedupItems(src, max) {
    var out = [], seen = {}, i;
    for (i = 0; i < src.length && out.length < (max || 12); i++) {
      if (!src[i] || !src[i].name) continue;
      var key = String(src[i].spotifyId || src[i].videoId || src[i].albumId || src[i].playlistId || src[i].name).toLowerCase();
      if (seen[key]) continue; seen[key] = 1; out.push(src[i]);
    }
    return out;
  }
  function saudadeItems() {
    var c = spCache();
    return dedupItems(recents().concat(c.recent || [], c.top || [], favs(), c.liked || []), 12);
  }
  function lovedAlbums() {
    var c = spCache(), out = [], seen = {}, i, it;
    var src = (c.albums || []).slice();
    var tracks = (c.liked || []).concat(c.top || [], c.recent || [], recents(), favs());
    for (i = 0; i < tracks.length; i++) {
      it = tracks[i];
      if (it && it.album && it.albumId) src.push({ kind: 'album', albumId: it.albumId, name: it.album,
        sub: 'Álbum · ' + (it.artist || it.sub || ''), img: it.img });
    }
    for (i = 0; i < src.length && out.length < 12; i++) {
      it = src[i]; if (!it || !it.name) continue;
      var key = String(it.albumId || it.name).toLowerCase();
      if (seen[key]) continue; seen[key] = 1; out.push(it);
    }
    return out;
  }
  function homePillsHtml() {
    var pills = [['Tudo', 'home'], ['Músicas', 'library'], ['Podcasts', 'search'], ['Audiolivros', 'search']], h = '<div class="home-pills">', i;
    for (i = 0; i < pills.length; i++)
      h += '<span class="home-pill foc' + (i === 0 ? ' on' : '') + '" data-act="home-filter" data-id="' + pills[i][1] + '">' + pills[i][0] + '</span>';
    return h + '<span class="home-greet">' + greeting() + (prefs().theme === 'natal' ? ' 🎄' : '') + '</span></div>';
  }
  function lyricPreviewHtml() {
    var lines = [], i, t = audio.currentTime || 0, cur = -1;
    if (lyricsLines.length) {
      for (i = 0; i < lyricsLines.length; i++) if (lyricsLines[i].t <= t) cur = i;
      var from = Math.max(0, cur);
      for (i = from; i < lyricsLines.length && lines.length < 3; i++)
        if (lyricsLines[i].text) lines.push(lyricsLines[i].text);
    } else if (lyricsText && lyricsText.length < 220) lines = lyricsText.split('\n').slice(0, 3);
    if (!lines.length) lines = ['A letra aparece aqui', 'quando a música tocar'];
    var h = '<div class="rail-lyric foc" data-act="rail-lyrics"><div class="rail-lyric-k">Prévia da letra</div>';
    for (i = 0; i < lines.length; i++) h += '<div class="rail-lyric-line">' + esc(lines[i]) + '</div>';
    return h + '</div>';
  }
  function rightRailHtml() {
    /* Painel da direita igual a foto: tocando agora, capa, letra,
       videoclipes relacionados e sobre o artista. */
    var st = current || recents()[0] || favs()[0] || null;
    var head = current ? 'Tocando agora' : (spConnected() && spCache().liked && spCache().liked.length ? 'Músicas curtidas' : 'Tocando agora');
    var h = '<aside class="right-rail"><div class="rail-head"><span>' + esc(head) + '</span>' +
      '<span class="rail-x foc" data-act="rail-queue">☰</span></div>';
    if (st) {
      h += '<div class="rail-cover foc" data-act="tab" data-id="now">' +
        (coverFor(st) ? '<img src="' + esc(bigImg(st)) + '" onerror="this.style.display=\'none\'">' : '<span class="rail-cover-ph" style="' + seedGrad(st.name) + '">&#9835;</span>') + '</div>' +
        '<div class="rail-title foc" data-act="tab" data-id="now">' + esc(st.name) + (current && (isFav(current) || isLiked(current)) ? ' <span class="rail-check">●</span>' : '') + '</div>' +
        '<div class="rail-artist foc" data-act="' + (current ? 'open-current-artist' : 'artist-search') + '" data-id="' + esc(st.artist || st.sub || '') + '">' + esc(st.artist || st.sub || '') + '</div>';
    } else {
      h += '<div class="rail-cover foc" data-act="tab" data-id="search"><span class="rail-cover-ph" style="' + seedGrad('Cafezeira') + '">&#9749;</span></div>' +
        '<div class="rail-title">Sua música aqui</div><div class="rail-artist">Busque e toque sem anúncio</div>';
    }
    h += lyricPreviewHtml();
    var rel = dedupItems(queue.slice(qIdx + 1).concat(recents(), favs()), 3);
    lists['rail-rel'] = rel;
    h += '<div class="rail-sec">Videoclipes relacionados</div>';
    if (rel.length) {
      for (var i = 0; i < rel.length; i++)
        h += '<div class="rail-rel foc" data-act="play" data-list="rail-rel" data-idx="' + i + '">' +
          (rel[i].img ? '<img src="' + esc(rel[i].img) + '" onerror="this.style.display=\'none\'">' : '<span class="rail-rel-ph">&#9654;</span>') +
          '<span class="rail-rel-main"><b>' + esc(rel[i].name) + '</b><small>' + esc(rel[i].artist || rel[i].sub || '') + '</small></span></div>';
    } else h += '<div class="rail-empty">Toque uma música e as próximas aparecem aqui.</div>';
    h += '<div class="rail-sec">Sobre o artista</div>' +
      '<div class="rail-about foc" data-act="' + (current ? 'open-current-artist' : 'artist-search') + '" data-id="' + esc(st ? (st.artist || st.sub || '') : '') + '">' +
      (st && st.img ? '<img src="' + esc(bigImg(st)) + '" onerror="this.style.display=\'none\'">' : '<span class="rail-about-ph">&#9835;</span>') +
      '<span><b>' + esc(st ? (st.artist || st.sub || st.name) : 'Cafezeira') + '</b><small>OK abre músicas e álbuns</small></span></div>' +
      '<div class="rail-connect foc" data-act="rail-connect">Connect · esta TV + celular/PC</div>';
    return h + '</aside>';
  }
  function discoveryHtml() {
    if (discoveryCache) return discoveryCache;
    return '<div id="home-discovery"><div class="shelf"><div class="shelf-title">Músicas em alta</div>' +
      '<div class="loading">Carregando as mais tocadas…</div></div></div>';
  }
  function fetchDiscovery() {
    if (discoveryCache || discoveryLoading || !ext().yt) return;
    discoveryLoading = true;
    ytSearchAll('top musicas brasil mais tocadas official audio', function (cands) {
      discoveryLoading = false;
      var tracks = [], i;
      for (i = 0; i < Math.min(cands.length, 20); i++)
        tracks.push({ kind: 'track', videoId: cands[i].videoId, name: cands[i].title, sub: cands[i].author,
          artist: cands[i].author, img: cands[i].img, duration: cands[i].duration * 1000, ytCand: cands[i] });
      if (!tracks.length) return;
      var seen = {}, artists = [];
      for (i = 0; i < tracks.length && artists.length < 10; i++) {
        var a = (tracks[i].artist || '').replace(/\s*-\s*Topic$/i, '');
        if (a && !seen[a.toLowerCase()]) { seen[a.toLowerCase()] = 1;
          artists.push({ name: a, sub: 'Artista popular', img: tracks[i].img }); }
      }
      var spArtists = spCache().topArtists;
      var artistHtml;
      if (spArtists && spArtists.length) artistHtml = shelfHtml('Artistas populares', spArtists, 'sp-artists');
      else {
        artistHtml = '<div class="shelf"><div class="shelf-title">Artistas populares</div><div class="row">';
        for (i = 0; i < artists.length; i++)
          artistHtml += '<div class="card artist-card foc" data-act="artist-search" data-id="' + esc(artists[i].name) + '">' +
            '<div class="cover artist-cover" style="' + seedGrad(artists[i].name) + '">' +
            (artists[i].img ? '<img src="' + esc(bigImg(artists[i])) + '" onerror="this.style.display=\'none\'">' : '') +
            '<div class="note">&#9835;</div></div><div class="card-name">' + esc(artists[i].name) + '</div>' +
            '<div class="card-sub">Artista popular</div></div>';
        artistHtml += '</div></div>';
      }
      lists['charts'] = tracks;
      var chart = '<div class="shelf"><div class="shelf-title">Paradas · Top Brasil</div><div class="chart-grid">', k;
      for (k = 0; k < Math.min(tracks.length, 10); k++)
        chart += '<div class="chart-row foc" data-act="play" data-list="charts" data-idx="' + k + '">' +
          '<span class="chart-num">' + (k + 1) + '</span>' +
          (tracks[k].img ? '<img class="timg" src="' + esc(tracks[k].img) + '" onerror="this.style.display=\'none\'">' : '<span class="timg ph">&#9835;</span>') +
          '<span class="tmain"><span class="tname">' + esc(tracks[k].name) + '</span><small>' + esc(tracks[k].sub || '') + '</small></span></div>';
      chart += '</div></div>';
      discoveryCache = shelfHtml('Músicas em alta', tracks.slice(0, 12), 'trending') + artistHtml + chart;
      lists['trending'] = tracks.slice(0, 12);
      var el = document.getElementById('home-discovery');
      if (el && tab === 'home') { el.innerHTML = discoveryCache; refocusIfLost(); }
      logEvent('app', 'Músicas em alta, artistas populares e paradas carregados');
    });
  }
  function browseHtml() {
    var genres = [['Sertanejo','#8d2f1b'],['Funk','#7b1fa2'],['Pagode','#0f766e'],['Rock','#374151'],
      ['Pop','#db2777'],['MPB','#166534'],['Gospel','#92400e'],['Eletrônica','#1d4ed8'],
      ['Rap','#111827'],['Forró','#b45309'],['Anos 80','#6d28d9'],['Infantil','#0284c7']], h =
      '<div class="shelf"><div class="shelf-title">Navegar por gênero</div><div class="browse-grid">', i;
    for (i = 0; i < genres.length; i++)
      h += '<div class="browse-tile foc" data-act="genre-search" data-id="' + esc(genres[i][0]) +
        '" style="background:' + genres[i][1] + '"><span>' + esc(genres[i][0]) + '</span></div>';
    return h + '</div></div>';
  }
  function featuredItem() {
    var c = spCache(), pls = (c.playlists || []).concat(publicPlaylists(), ytPlaylists()), i;
    for (i = 0; i < pls.length; i++) if (pls[i].img) return pls[i];
    if (pls.length) return pls[0];
    return current || recents()[0] || favs()[0] || null;
  }
  function tvHeroHtml() {
    /* Igual a foto Spotify TV: titulo grande da playlist a esquerda,
       capa/foto grande de fundo a direita sumindo no gradiente. */
    var feat = featuredItem();
    lists['hero'] = feat ? [feat] : [];
    var kind = !feat ? 'CAFEZEIRA' : feat.kind === 'ytplaylist' ? 'Playlist · YouTube' : feat.kind === 'playlist' ? 'Playlist · Spotify' :
      feat.kind === 'album' ? 'Álbum' : feat.kind === 'artist' ? 'Artista' : 'Tocando pra você';
    var meta = feat ? ((feat.sub || '') + (feat.count ? ' · ' + feat.count + ' músicas' : '')) :
      'Spotify, YouTube e rádio · sem anúncio';
    return '<div class="tv-hero foc" data-act="hero-open" style="background:#000">' +
      (feat && feat.img ? '<img class="tv-hero-img" src="' + esc(bigImg(feat)) + '" onerror="this.style.display=\'none\'">' : '') +
      '<div class="tv-hero-shade"></div>' +
      '<div class="tv-hero-txt"><div class="hero-k">' + esc(kind) + '</div>' +
      '<div class="tv-hero-t">' + esc(feat ? feat.name : 'Músicas em alta pra você') + '</div>' +
      '<div class="tv-hero-s">' + esc(meta) + '</div>' +
      '<div class="tv-hero-d">' + (feat ? 'OK abre · sempre atualizada no Cafezeira' : 'Biblioteca à esquerda, grade rápida e paradas aqui') + '</div></div></div>';
  }
  function quickItems() {
    var c = spCache(), out = [], seen = {};
    function add(it, actName, idx) {
      if (!it || !it.name || out.length >= 8) return;
      var key = (it.kind || actName) + ':' + it.name.toLowerCase();
      if (seen[key]) return; seen[key] = 1;
      out.push({ name: it.name, img: it.img || '', actName: actName, idx: idx == null ? -1 : idx, item: it });
    }
    if (spConnected() && c.liked && c.liked.length)
      add({ name: 'Músicas Curtidas', kind: 'liked' }, 'side-liked');
    var pls = (c.playlists || []).concat(publicPlaylists()), i;
    lists['quick-pl'] = pls;
    for (i = 0; i < pls.length; i++) add(pls[i], 'open-playlist', i);
    var yq = ytPlaylists();
    for (i = 0; i < yq.length; i++) add(yq[i], 'open-yt-playlist', i);
    var locals = localPlaylists();
    for (i = 0; i < locals.length; i++) add({ name: locals[i].name, kind: 'local' }, 'local-open', i);
    var rec = recents().concat(favs());
    lists['quick-rec'] = rec;
    for (i = 0; i < rec.length; i++) add(rec[i], 'play', i);
    var fill = [['Buscar música', 'tab', 'search'], ['Biblioteca', 'tab', 'library'],
      ['Extensões', 'tab', 'ext'], ['Tocando agora', 'tab', 'now'], ['Configurações', 'tab', 'settings']];
    for (i = 0; i < fill.length && out.length < 8; i++)
      add({ name: fill[i][0], kind: 'shortcut' }, 'tab:' + fill[i][2]);
    return out;
  }
  function quickGridHtml() {
    var items = quickItems(), h = '<div class="quick-grid">', i;
    lists['quick'] = items;
    for (i = 0; i < items.length; i++) {
      var it = items[i];
      h += '<div class="quick-tile foc" data-act="quick-open" data-idx="' + i + '">' +
        (coverFor(it) ? '<img class="quick-img" src="' + esc(coverFor(it)) + '" onerror="this.style.display=\'none\'">'
                : '<span class="quick-img quick-ph" style="' + seedGrad(it.name) + '">&#9835;</span>') +
        '<span class="quick-name">' + esc(it.name) + '</span></div>';
    }
    return h + '</div>';
  }
  function jumpBackHtml() {
    var c = spCache(), out = [], seen = {}, src = recents().concat(c.recent || [], favs(), downloads()), i;
    for (i = 0; i < src.length && out.length < 12; i++) {
      if (!src[i] || !src[i].name) continue;
      var key = src[i].name.toLowerCase();
      if (seen[key]) continue; seen[key] = 1; out.push(src[i]);
    }
    if (!out.length) out = publicPlaylists().slice(0, 12);
    return shelfHtml('Jump back in · Voltar a ouvir', out, 'jump-back');
  }
  function connectCardsHtml() {
    return '<div class="connectrow">' +
      '<div class="connectcard foc youtube" data-act="welcome-youtube">' +
        '<div class="cc-badge cc-badge-yt">&#9654;</div>' +
        '<div class="cc-t">Usar YouTube ★</div>' +
        '<div class="cc-s"><b>Recomendado.</b> Sem login,<br>sem Premium e sem anúncio.<br>Playlists e qualidade máxima.</div>' +
        '<div class="cc-btn">Ouvir agora</div></div>' +
      '<div class="connectcard foc spotify" data-act="welcome-spotify">' +
        '<img class="cc-sp-cover" src="' + SPOTIFY_COVER + '" alt="Spotify">' +
        '<div class="cc-t">Entrar no Spotify</div>' +
        '<div class="cc-s">QR direto aqui na TV.<br>Sem Premium do dono,<br>a biblioteca fica bloqueada.</div>' +
        '<div class="cc-btn">Conectar agora</div></div>' +
      '<div class="connectcard foc settings-card" data-act="tab" data-id="settings">' +
        '<div class="cc-badge cc-badge-set">&#9881;</div>' +
        '<div class="cc-t">Configurações</div>' +
        '<div class="cc-s">Tema, qualidade máxima,<br>atualizar e o Registro.</div>' +
        '<div class="cc-btn">Abrir</div></div>' +
      '</div>';
  }
  var setupStep = 1;
  function setupHead(step, title, sub) {
    var dots = '', i;
    for (i = 1; i <= 3; i++) dots += '<span class="setup-dot' + (i <= step ? ' on' : '') + '"></span>';
    return '<div class="welcome-hero setup-hero"><div class="welcome-logo"><span class="wl-cup">&#9749;</span><span class="wl-note">&#9835;</span></div>' +
      '<div class="welcome-txt"><div class="welcome-k">CAFEZEIRA · CONFIGURAR · PASSO ' + step + ' DE 3</div>' +
      '<div class="welcome-t">' + title + '</div><div class="welcome-s">' + sub + '</div>' +
      '<div class="setup-dots">' + dots + '</div></div></div>';
  }
  function renderWelcome() { renderSetup(1); }
  function renderSetup(step) {
    /* Setup inicial tipo JOTV: antes de entrar, conecta e configura
       o que precisa; depois abre o app. Uma vez so (onboarded). */
    stopPoll(); tab = 'home'; renderTabs(); backFn = null; page.scrollTop = 0; updateMini();
    setupStep = step;
    if (step === 1) {
      page.innerHTML = setupHead(1, 'Conectar suas músicas',
        'Recomendado: YouTube, sem login e sem Premium. Ou entre no Spotify pelo QR do celular para puxar suas playlists.') +
        '<div class="setup-body">' + connectCardsHtml() +
        '<div class="setrow foc welcome-skip" data-act="setup-next" data-id="2"><div class="t">Continuar sem conectar</div><div class="s">Buscar música, favoritos e rádio continuam funcionando</div></div>' +
        logPanelHtml() + '</div>';
      focusFirst('.connectcard.youtube') || focusFirst('.connectcard');
    } else if (step === 2) {
      var th = prefs().theme;
      function trow(id, name, desc) {
        return '<div class="setrow foc" data-act="setup-theme" data-id="' + id + '"><span class="v">' + (th === id ? '✓' : '') + '</span><div class="t">' + name + '</div><div class="s">' + desc + '</div></div>';
      }
      page.innerHTML = setupHead(2, 'Visual e som',
        'Qualidade máxima por padrão (dá pra girar nas Configurações), Canvas ligado, sem anúncio. Escolha o tema e continue.') +
        '<div class="setup-body">' +
        trow('natal', '🎄 Tema Natal', 'Verde, vermelho e dourado com pisca-pisca') +
        trow('cafezeira', 'Tema Cafezeira', 'Preto e rosa, igual ao Revera') +
        trow('cafezitos', 'Tema Cafezitos', 'Azul-marinho e dourado') +
        '<div class="setrow foc" data-act="setup-lyric"><span class="v">' + (prefs().lyricBig ? 'Ligada' : 'Desligada') + '</span><div class="t">Letra grande</div><div class="s">Letra sincronizada grande na tela Tocando agora</div></div>' +
        '<div class="setrow foc" data-act="setup-next" data-id="3"><div class="t">Continuar →</div><div class="s">Último passo: extensões</div></div></div>';
      focusFirst('.setrow');
    } else {
      var e = ext();
      function erow(k, name, desc, on) {
        return '<div class="setrow foc" data-act="setup-ext" data-id="' + k + '"><span class="v">' + (on ? 'Ligada' : 'Desligada') + '</span><div class="t">' + name + '</div><div class="s">' + desc + '</div></div>';
      }
      page.innerHTML = setupHead(3, 'Extensões',
        'Já vêm ligadas. Toque para desligar alguma, ou abra o Cafezeira direto.') +
        '<div class="setup-body">' +
        erow('yt', 'YouTube ★ recomendado', 'Músicas e playlists sem login, sem anúncio', e.yt) +
        erow('spotify', 'Melzo — Spotify + YouTube', 'Biblioteca do Spotify e downloads', e.spotify) +
        erow('lyrics', 'Letras sincronizadas', 'Letra acompanhando a música', e.lyrics) +
        erow('radio', 'Rádio ao vivo', 'Rádios do Brasil e do mundo', e.radio) +
        '<div class="setrow foc setup-open" data-act="setup-finish"><div class="t">▶ Abrir o Cafezeira</div><div class="s">Tudo configurado · não aparece de novo</div></div></div>';
      focusFirst('.setup-open') || focusFirst('.setrow');
    }
    logEvent('app', 'Setup inicial · passo ' + step + ' de 3');
  }
  function fetchYtHome() {
    if (ytHomeCache || ytHomeLoading || !ext().yt) return;
    ytHomeLoading = true;
    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return; settled = true; ytHomeLoading = false;
      var el = document.getElementById('home-yt');
      if (el && tab === 'home') el.innerHTML = '';
    }, 7000);
    ytSearchAll('top musicas brasil official audio', function (cands) {
      if (settled) return; settled = true; clearTimeout(timer); ytHomeLoading = false;
      var out = [], i;
      for (i = 0; i < Math.min(cands.length, 12); i++)
        out.push({ kind: 'track', videoId: cands[i].videoId, name: cands[i].title, sub: cands[i].author,
          artist: cands[i].author, img: cands[i].img, duration: cands[i].duration * 1000, ytCand: cands[i] });
      ytHomeCache = shelfHtml('Músicas em alta no YouTube · sem anúncio', out, 'yt-home');
      var el = document.getElementById('home-yt');
      if (el && tab === 'home') { el.innerHTML = ytHomeCache; refocusIfLost(); }
    });
  }
  function renderHome() {
    var e = ext(), pr = prefs();
    if (!spConnected() && !pr.onboarded) { renderWelcome(); return; }
    var head = '<div class="greet">' + greeting() + (pr.theme === 'natal' ? ' 🎄' : '') + '</div><div class="greet-sub">' +
      (e.spotify && spConnected()
        ? (spBlocked() ? 'Spotify conectado · bloqueado sem Premium · modo sem API pelo YouTube' : 'Suas músicas do Spotify · sincronizado ' + lastSyncStr())
        : pr.source === 'youtube' ? 'YouTube · sem login' : 'Cafezeira') +
      ' · sem anúncio · qualidade máxima</div>' + spNoticeHtml();
    var c = spCache(), spHtml = '';
    if (e.spotify && spConnected()) {
      /* Igual ao Revera: abre direto nas musicas do Spotify, sem hero
         nem radio na frente. */
      spHtml = shelfHtml('Músicas curtidas', c.liked, 'sp-liked') +
        shelfHtml('Suas playlists do Spotify', c.playlists, 'sp-pl') +
        shelfHtml('Suas mais ouvidas', c.top, 'sp-top') +
        shelfHtml('Ouvidas recentemente no Spotify', c.recent, 'sp-recent') +
        shelfHtml('Álbuns salvos', c.albums, 'sp-albums') +
        shelfHtml('Artistas que você mais ouve', c.topArtists, 'sp-artists') +
        shelfHtml('Artistas seguidos', c.artists, 'sp-followed');
    }
    var pubHtml = shelfHtml('Suas playlists do YouTube ★ recomendado', ytPlaylists(), 'yt-pl') + ytPlaylistsPopularHtml() +
      shelfHtml('Playlists públicas do Spotify · sem Premium', publicPlaylists(), 'sp-public');
    var musicHtml = shelfHtml('Favoritos', favs(), 'fav') +
      (e.snaptube ? shelfHtml('Downloads · SnapTube', downloads(), 'downloads') : '');
    var topHtml;
    if (spHtml) topHtml = pubHtml + spHtml + musicHtml;
    else if (e.spotify && spConnected() && !spBlocked())
      topHtml = '<div class="loading">Sincronizando suas músicas do Spotify…</div>' + musicHtml + homeFallbackHtml();
    else topHtml = connectCardsHtml() + pubHtml + musicHtml +
      '<div id="home-yt">' + (ytHomeCache || '') + '</div>';
    var saudade = shelfHtml('Suas músicas estão com saudade', saudadeItems(), 'saudade');
    var loved = shelfHtml('Álbuns com as músicas que você adora', lovedAlbums(), 'loved-albums');
    var recentes = shelfHtml('Recentes', dedupItems(recents().concat(spCache().recent || []), 12), 'home-recentes');
    page.innerHTML = '<div class="sp-layout">' + sideLibHtml() + '<div class="main-col">' + homePillsHtml() + quickGridHtml() +
      saudade + loved + recentes + tvHeroHtml() + head + discoveryHtml() + topHtml + browseHtml() +
      logPanelHtml() +
      '<div id="home-main">' + (homeCache ? homeCache : skeletonHtml()) + '</div></div>' + rightRailHtml() + '</div>';
    focusFirst('.quick-tile') || focusFirst('.card') || focusFirst('.connectcard') || focusFirst('.shortcut') || focusFirst('.tab.active');
    syncIfStale(); fetchDiscovery(); fetchYtPlaylistsPopular();
    if (!spHtml) fetchYtHome();
    if (homeCache) return;
    if (!e.radio) { homeCache = homeFallbackHtml(); var el0 = document.getElementById('home-main'); if (el0) { el0.innerHTML = homeCache; refocusIfLost(); } return; }
    var done = 0, parts = {}, settled = false;
    var fallbackTimer = setTimeout(function () {
      if (settled) return; settled = true;
      var el = document.getElementById('home-main');
      if (el && tab === 'home') { el.innerHTML = homeFallbackHtml(); refocusIfLost(); }
    }, 2500);
    function finish() {
      if (++done < 3) return;
      settled = true; clearTimeout(fallbackTimer);
      var h = shelfHtml('Rádios em destaque no Brasil', parts.br || [], 'br') +
        shelfHtml('Sertanejo e moda de viola', parts.sert || [], 'sert') +
        shelfHtml('Rock e pop', parts.rock || [], 'rock');
      homeCache = (parts.br && parts.br.length) ? h : homeFallbackHtml();
      var el = document.getElementById('home-main');
      if (el && tab === 'home') { el.innerHTML = homeCache; refocusIfLost(); }
    }
    fetchStations('&country=Brazil', function (l) { parts.br = l; finish(); });
    fetchStations('&country=Brazil&tag=sertanejo', function (l) { parts.sert = l; finish(); });
    fetchStations('&country=Brazil&tag=rock', function (l) { parts.rock = l; finish(); });
  }

  function renderLibrary() {
    var e = ext(), f = favs(), r = recents();
    var h = '<div class="greet">Biblioteca</div><div id="lib-sp"></div>';
    h += spNoticeHtml();
    if (e.spotify && !spConnected())
      h += '<div class="setrow foc" data-act="sp-setup"><div class="t">Conectar Spotify</div><div class="s">Suas playlists e curtidas aqui, login pelo celular. Aviso: sem Premium do dono do app, a API bloqueia e vale o modo sem API (YouTube/rádio)</div></div>';
    if (!f.length && !r.length && !spConnected())
      h += '<div class="empty">Nada por aqui ainda.<br>Busque uma música ou toque uma rádio e aperte ♥ para favoritar.</div>';
    h += '<div class="setrow foc" data-act="yt-pl-add"><div class="t">▶ Puxar playlist do YouTube ★ recomendado</div><div class="s">Por QR no celular ou link — sem login, sem Premium, sem anúncio</div></div>' +
      shelfHtml('Suas playlists do YouTube ★ recomendado', ytPlaylists(), 'yt-pl') + ytPlaylistsPopularHtml() +
      '<div class="setrow foc" data-act="sp-public-add"><div class="t">🟢 Puxar playlist do Spotify sem Premium</div><div class="s">Playlist pública por QR no celular ou link — sem login, sem Premium</div></div>' +
      shelfHtml('Playlists públicas do Spotify · sem Premium', publicPlaylists(), 'sp-public') +
      '<div class="setrow foc" data-act="local-list"><div class="t">Minhas playlists nesta TV</div><div class="s">Criar e guardar músicas aqui, mesmo sem API do Spotify</div></div>' + shelfHtml('Favoritos', f, 'fav') + shelfHtml('Tocadas recentemente', r, 'recent') +
      (e.snaptube ? shelfHtml('Downloads · SnapTube', downloads(), 'downloads') : '');
    if (e.spotify && spConnected()) {
      var c = spCache();
      h = '<div class="greet">Biblioteca</div><div class="greet-sub">' +
        (spBlocked() ? 'Spotify bloqueado sem Premium · mostrando cache e modo sem API' : 'Spotify sincronizado ' + lastSyncStr() + ' · atualiza sozinho') + '</div>' + spNoticeHtml() +
        '<div class="setrow foc" data-act="yt-pl-add"><div class="t">▶ Puxar playlist do YouTube ★ recomendado</div><div class="s">Por QR no celular ou link — sem login, sem Premium, sem anúncio</div></div>' +
        shelfHtml('Suas playlists do YouTube ★ recomendado', ytPlaylists(), 'yt-pl') + ytPlaylistsPopularHtml() +
        shelfHtml('Playlists do Spotify', c.playlists, 'sp-pl') +
        shelfHtml('Playlists públicas · sem Premium', publicPlaylists(), 'sp-public') +
        '<div class="setrow foc" data-act="sp-public-add"><div class="t">🟢 Puxar playlist pública sem Premium</div><div class="s">Por QR no celular ou link — funciona mesmo com a API bloqueada</div></div>' +
        shelfHtml('Músicas curtidas', c.liked, 'sp-liked') +
        shelfHtml('Suas mais ouvidas', c.top, 'sp-top') +
        shelfHtml('Ouvidas recentemente no Spotify', c.recent, 'sp-recent') +
        shelfHtml('Álbuns salvos', c.albums, 'sp-albums') +
        shelfHtml('Artistas seguidos', c.artists, 'sp-followed') +
        '<div class="setrow foc" data-act="local-list"><div class="t">Minhas playlists nesta TV</div><div class="s">Criar aqui e enviar ao Spotify quando a API liberar</div></div>' + shelfHtml('Favoritos nesta TV', f, 'fav') + shelfHtml('Tocadas recentemente', r, 'recent') +
        (e.snaptube ? shelfHtml('Downloads · SnapTube', downloads(), 'downloads') : '');
      if (!c.playlists && !spBlocked()) h += '<div class="loading">Sincronizando…</div>';
      if (spBlocked()) h += '<div class="setrow foc" data-act="tab" data-id="search"><div class="t">Buscar no YouTube (sem API)</div><div class="s">Funciona sem Spotify: música, rádio e favoritos continuam</div></div>';
    }
    page.innerHTML = h; focusFirst('.card') || focusFirst('.setrow');
    syncIfStale(); fetchYtPlaylistsPopular();
  }

  var trackListState = null;
  function trackRowsHtml(items, listId, from, to) {
    var h = '', i;
    for (i = from; i < to && i < items.length; i++) h += rowHtml(items[i], i, listId);
    return h;
  }
  function renderTrackList(title, items, listId, sub) {
    stopPoll(); backFn = function () { go('library'); };
    lists[listId] = items;
    /* Lista gigante (3000+): renderiza em blocos p/ nao travar a TV;
       a fila de reproducao tem TODAS as faixas mesmo assim. */
    var shown = Math.min(items.length, 250);
    trackListState = { title: title, items: items, listId: listId, sub: sub, shown: shown };
    var h = '<div class="greet">' + esc(title) + '</div><div class="greet-sub">' + items.length +
      ' faixas · ' + esc(sub || 'toca pelo equivalente no YouTube, sem DRM') + '</div><div class="tlist" id="tlist">' +
      trackRowsHtml(items, listId, 0, shown) + '</div>';
    if (shown < items.length)
      h += '<div class="setrow foc" data-act="track-more" id="track-more"><div class="t">Mostrar mais faixas</div>' +
        '<div class="s">Mostrando ' + shown + ' de ' + items.length + ' · a fila já tem todas</div></div>';
    page.innerHTML = h; page.scrollTop = 0; focusFirst('.trow');
  }
  function trackMore() {
    var st = trackListState; if (!st) return;
    var from = st.shown, to = Math.min(st.items.length, from + 250);
    st.shown = to;
    var tl = document.getElementById('tlist');
    if (tl) tl.insertAdjacentHTML('beforeend', trackRowsHtml(st.items, st.listId, from, to));
    var btn = document.getElementById('track-more');
    if (btn) {
      if (to >= st.items.length) btn.parentNode.removeChild(btn);
      else btn.innerHTML = '<div class="t">Mostrar mais faixas</div><div class="s">Mostrando ' + to +
        ' de ' + st.items.length + ' · a fila já tem todas</div>';
    }
    var rows = document.querySelectorAll('.trow');
    if (rows[from]) setFocus(rows[from]);
  }
  function ytFallbackList(title, query) {
    /* Sem API do Spotify: acha o equivalente no YouTube pelo nome. */
    page.innerHTML = '<div class="greet">' + esc(title) + '</div>' + spNoticeHtml() +
      '<div class="loading">Buscando equivalente no YouTube (modo sem API)…</div>';
    focusFirst('.tab.active');
    ytSearchAll(query, function (cands) {
      var out = [], i;
      for (i = 0; i < Math.min(cands.length, 20); i++)
        out.push({ kind: 'track', videoId: cands[i].videoId, name: cands[i].title, sub: cands[i].author,
          artist: cands[i].author, img: cands[i].img, duration: cands[i].duration * 1000, ytCand: cands[i] });
      if (out.length) renderTrackList(title, out, 'yt-fallback', 'equivalente no YouTube, sem API do Spotify');
      else page.innerHTML = '<div class="greet">' + esc(title) + '</div>' + spNoticeHtml() +
        '<div class="empty">Não achei equivalente agora. Tente Buscar → Música · YouTube, ou uma rádio.</div>' +
        '<div class="setrow foc" data-act="tab" data-id="search"><div class="t">Buscar música</div></div>';
      focusFirst('.trow') || focusFirst('.setrow');
    });
  }
  function openPlaylist(pl) {
    if (pl.public || spBlocked() || !spConnected()) {
      page.innerHTML = '<div class="greet">' + esc(pl.name) + '</div><div class="loading">Puxando faixas da playlist pública (sem Premium)…</div>';
      focusFirst('.tab.active');
      spPublicTracksAll(pl.playlistId, function (tracks, total) {
        cachePublicTracks(pl.playlistId, tracks);
        renderTrackList(pl.name, tracks, 'pl-' + pl.playlistId,
          tracks.length + ' de ' + total + ' faixas · pública · sem Premium · toca pelo equivalente');
      }, function () {
      spEmbedFetch('playlist', pl.playlistId, function (r) {
        cachePublicTracks(pl.playlistId, r.tracks);
        renderTrackList(r.name || pl.name, r.tracks, 'pl-' + pl.playlistId,
          'playlist pública do Spotify · sem Premium · toca pelo equivalente no YouTube');
      }, function () {
        var cached = publicTracksCache()[pl.playlistId];
        if (cached && cached.tracks && cached.tracks.length)
          renderTrackList(pl.name, cached.tracks, 'pl-' + pl.playlistId, 'salva nesta TV · sem Premium');
        else ytFallbackList(pl.name, pl.name + ' playlist');
      });
      });
      return;
    }
    page.innerHTML = '<div class="greet">' + esc(pl.name) + '</div><div class="loading">Carregando faixas do Spotify…</div>';
    focusFirst('.tab.active');
    var items = [];
    function pageFetch(offset) {
      spApi('/playlists/' + pl.playlistId + '/tracks?limit=100&offset=' + offset, function (d) {
        var got = d.items || [];
        items = items.concat(spTracks(got, true));
        var el = page.querySelector('.loading');
        if (el && (d.next || items.length < (d.total || 0)))
          el.textContent = 'Puxando TODAS as faixas do Spotify… ' + items.length + (d.total ? ' de ' + d.total : '');
        if (got.length && (d.next || items.length < (d.total || 0))) pageFetch(offset + got.length);
        else renderTrackList(pl.name, items, 'pl-' + pl.playlistId);
      }, function () {
        if (spBlocked()) { openPlaylist({ kind: 'playlist', public: true, playlistId: pl.playlistId, name: pl.name }); return; }
        page.innerHTML = '<div class="greet">' + esc(pl.name) + '</div><div class="empty">Não consegui carregar. ' +
          'Playlist editorial do Spotify pode estar bloqueada para apps; tente uma sua, ou busque no YouTube.</div>' +
          '<div class="setrow foc" data-act="tab" data-id="search"><div class="t">Buscar no YouTube</div></div>';
        focusFirst('.setrow');
      });
    }
    pageFetch(0);
  }

  function openAlbum(al) {
    if (al.public || spBlocked() || !spConnected()) {
      page.innerHTML = '<div class="greet">' + esc(al.name) + '</div><div class="loading">Puxando faixas do álbum público (sem Premium)…</div>';
      focusFirst('.tab.active');
      spEmbedFetch('album', al.albumId, function (r) {
        renderTrackList(r.name || al.name, r.tracks, 'al-' + al.albumId,
          'álbum público do Spotify · sem Premium · toca pelo equivalente no YouTube');
      }, function () { ytFallbackList(al.name, (al.sub || '') + ' ' + al.name + ' album'); });
      return;
    }
    page.innerHTML = '<div class="greet">' + esc(al.name) + '</div><div class="loading">Carregando faixas…</div>';
    focusFirst('.tab.active');
    var alItems = [];
    (function alPage(offset) {
      spApi('/albums/' + al.albumId + '/tracks?limit=50&offset=' + offset, function (d) {
        var got = d.items || [], i;
        alItems = alItems.concat(spTracks(got, false));
        if (got.length && (d.next || alItems.length < (d.total || 0))) { alPage(offset + got.length); return; }
        for (i = 0; i < alItems.length; i++) { if (!alItems[i].img) alItems[i].img = al.img; if (!alItems[i].album) alItems[i].album = al.name; }
        renderTrackList(al.name, alItems, 'al-' + al.albumId);
      }, function () {
      if (spBlocked()) { openAlbum({ kind: 'album', public: true, albumId: al.albumId, name: al.name }); return; }
        page.innerHTML = '<div class="empty">Não consegui carregar o álbum.</div>';
      });
    })(0);
  }
  /* ---------- perfil do artista ----------
     Entrada principal: Tocando agora -> OK na capa/nome ou 'Ver
     artista'. Pagina com foto, musicas e albuns. Spotify pela API
     quando liberada; sem Premium/API (ou faixa vinda do YouTube sem
     artistId), perfil equivalente pelo YouTube. Abrir o perfil NAO
     para a musica que esta tocando; Voltar volta p/ onde estava. */
  function cleanArtistName(name, trackName) {
    var n = String(name || '').replace(/^\s+|\s+$/g, '');
    n = n.replace(/\s*-\s*Topic$/i, '').replace(/\s*VEVO$/i, '')
      .replace(/\s*\((official|oficial)[^)]*\)\s*$/i, '')
      .replace(/\s+(official|oficial)\s*$/i, '')
      .replace(/^\s+|\s+$/g, '');
    if (!n && trackName && trackName.indexOf(' - ') > 0)
      n = trackName.split(' - ')[0].replace(/^\s+|\s+$/g, '');
    return n;
  }
  function currentArtistItem() {
    if (!current || current.kind === 'radio') return null;
    var name = cleanArtistName(current.artist || (current.sub || '').split(',')[0], current.name);
    if (!name && !current.artistId) return null;
    return { kind: 'artist', artistId: current.artistId || '', name: name || 'Artista',
      img: current.img || '', sub: 'Artista', fromNow: true };
  }
  function openCurrentArtist() {
    var ar = currentArtistItem();
    if (!ar) { toast('Nenhum artista tocando agora', 2200); return; }
    logEvent('app', 'Abrindo perfil do artista: ' + ar.name);
    openArtist(ar);
  }
  function artistBackFn(ar) {
    return (ar && ar.fromNow) || tab === 'now'
      ? function () { go('now'); }
      : function () { go('library'); };
  }
  function renderArtistProfile(ar, songs, albums, sourceLabel) {
    stopPoll();
    artistProfile = { artistId: ar.artistId || '', name: ar.name, img: ar.img || '',
      fromNow: !!ar.fromNow, songs: songs || [], albums: albums || [] };
    backFn = artistBackFn(ar);
    lists['artist-songs'] = artistProfile.songs;
    lists['artist-albums'] = artistProfile.albums;
    var h = '<div class="artist-head">' +
      '<div class="artist-photo" style="' + seedGrad(ar.name) + '">' +
      (ar.img ? '<img src="' + esc(bigImg(ar)) + '" onerror="this.style.display=\'none\'">' : '') +
      '<div class="note">&#9835;</div></div>' +
      '<div class="artist-meta"><div class="artist-kicker">Artista</div>' +
      '<div class="artist-name">' + esc(ar.name) + '</div>' +
      '<div class="artist-sub">' + esc(sourceLabel || '') +
      (artistProfile.songs.length ? ' · ' + artistProfile.songs.length + ' músicas' : '') +
      (artistProfile.albums.length ? ' · ' + artistProfile.albums.length + ' álbuns' : '') + '</div>' +
      '<div class="artist-actions">' +
      (artistProfile.songs.length ? '<div class="tool foc artist-play" data-act="artist-play-all">&#9654; Tocar músicas</div>' : '') +
      (ar.artistId ? '<div class="tool foc" data-act="follow-artist">Seguir artista</div>' : '') +
      '<div class="tool foc" data-act="artist-back">' +
      (ar.fromNow ? 'Voltar ao Tocando agora' : 'Voltar') + '</div>' +
      '</div></div></div>';
    if (artistProfile.songs.length) {
      h += '<div class="shelf"><div class="shelf-title">Músicas · Mais ouvidas</div><div class="tlist artist-tlist">';
      for (var i = 0; i < artistProfile.songs.length; i++)
        h += rowHtml(artistProfile.songs[i], i, 'artist-songs');
      h += '</div></div>';
    }
    if (artistProfile.albums.length)
      h += shelfHtml(ar.albumsTitle || 'Álbuns', artistProfile.albums, 'artist-albums');
    if (!artistProfile.songs.length && !artistProfile.albums.length)
      h += '<div class="empty">Não achei músicas nem álbuns deste artista agora.</div>' +
        '<div class="setrow foc" data-act="tab" data-id="search"><div class="t">Buscar música</div></div>';
    page.innerHTML = h; page.scrollTop = 0;
    focusFirst('.artist-play') || focusFirst('.artist-actions .tool') || focusFirst('.trow') || focusFirst('.setrow');
    logEvent('app', 'Perfil de ' + ar.name + ': ' + artistProfile.songs.length +
      ' músicas e ' + artistProfile.albums.length + ' álbuns');
  }
  function ytArtistProfile(ar, note) {
    page.innerHTML = '<div class="greet">' + esc(ar.name) + '</div>' +
      '<div class="loading">Carregando músicas e álbuns do artista no YouTube…</div>';
    focusFirst('.tab.active');
    function toTracks(cands, max, artistName) {
      var out = [], seen = {}, i, c;
      for (i = 0; i < cands.length && out.length < max; i++) {
        c = cands[i];
        if (!c.videoId || seen[c.videoId]) continue;
        seen[c.videoId] = 1;
        out.push({ kind: 'track', videoId: c.videoId, name: c.title,
          sub: c.author || artistName, artist: artistName, img: c.img,
          duration: (c.duration || 0) * 1000, ytCand: c });
      }
      return out;
    }
    ytSearchAll(ar.name + ' official audio', function (cands) {
      var songs = toTracks(cands || [], 20, ar.name);
      if (!ar.img && songs.length) ar.img = songs[0].img;
      ytSearchAll(ar.name + ' álbum completo', function (acands) {
        var albums = toTracks(acands || [], 12, ar.name);
        /* Album de verdade costuma ser longo: os longos primeiro. */
        albums.sort(function (x, y) { return (y.duration || 0) - (x.duration || 0); });
        ar.albumsTitle = 'Álbuns e coletâneas no YouTube';
        renderArtistProfile(ar, songs, albums,
          (note || 'Perfil pelo YouTube') + ' · sem anúncio');
      });
    });
  }
  function spArtistProfile(ar) {
    page.innerHTML = '<div class="greet">' + esc(ar.name) + '</div>' +
      '<div class="loading">Carregando músicas e álbuns do artista no Spotify…</div>';
    focusFirst('.tab.active');
    var pending = 3, songs = null, albums = [], meta = '', failed = false;
    function done() {
      if (--pending > 0) return;
      if (failed || !songs) { ytArtistProfile(ar, 'Spotify não liberou · perfil pelo YouTube'); return; }
      ar.albumsTitle = 'Álbuns e singles';
      renderArtistProfile(ar, songs, albums, meta || 'Perfil pelo Spotify');
    }
    spApi('/artists/' + ar.artistId, function (d) {
      if (d) {
        if (d.name) ar.name = d.name;
        if (d.images && d.images.length) ar.img = d.images[0].url;
        var bits = [];
        if (d.followers && d.followers.total)
          bits.push(d.followers.total.toLocaleString('pt-BR') + ' seguidores no Spotify');
        if (d.genres && d.genres.length) bits.push(d.genres.slice(0, 3).join(', '));
        meta = bits.join(' · ');
      }
      done();
    }, function () { done(); });
    spApi('/artists/' + ar.artistId + '/top-tracks?market=BR', function (d) {
      songs = spTracks(d.tracks, false); done();
    }, function () { failed = true; done(); });
    spApi('/artists/' + ar.artistId + '/albums?include_groups=album,single&limit=50&market=BR',
      function (d) {
        var items = (d && d.items) || [], seen = {}, i, a, key;
        for (i = 0; i < items.length; i++) {
          a = items[i]; if (!a || !a.id) continue;
          key = norm(a.name) + '|' + (a.release_date || '').slice(0, 4);
          if (seen[key]) continue;
          seen[key] = 1;
          albums.push({ kind: 'album', albumId: a.id, name: a.name,
            img: a.images && a.images.length ? a.images[0].url : '',
            sub: (a.album_type === 'single' ? 'Single' : 'Álbum') +
              (a.release_date ? ' · ' + a.release_date.slice(0, 4) : '') +
              (a.total_tracks ? ' · ' + a.total_tracks + ' faixas' : '') });
        }
        done();
      }, function () { done(); });
  }
  function openArtist(ar) {
    if (!ar) return;
    ar = { kind: 'artist', artistId: ar.artistId || '',
      name: cleanArtistName(ar.name, '') || ar.name || 'Artista',
      img: ar.img || '', sub: ar.sub || 'Artista', fromNow: !!ar.fromNow };
    backFn = artistBackFn(ar);
    if (ar.artistId && spConnected() && !spBlocked()) { spArtistProfile(ar); return; }
    if (!ar.artistId && spConnected() && !spBlocked()) {
      /* Faixa veio do YouTube: acha o artista no Spotify pelo nome
         p/ mostrar musicas + albuns de verdade; se nao achar (ou a
         API bloquear), cai p/ perfil do YouTube sem travar. */
      page.innerHTML = '<div class="greet">' + esc(ar.name) + '</div>' +
        '<div class="loading">Procurando o artista…</div>';
      focusFirst('.tab.active');
      spApi('/search?type=artist&limit=5&market=BR&q=' + encodeURIComponent(ar.name),
        function (d) {
          var items = (d.artists && d.artists.items) || [], best = null, i, a;
          for (i = 0; i < items.length; i++) {
            a = items[i]; if (!a || !a.id) continue;
            if (norm(a.name) === norm(ar.name)) { best = a; break; }
            if (!best && norm(a.name).indexOf(norm(ar.name)) >= 0) best = a;
          }
          if (best) {
            ar.artistId = best.id; ar.name = best.name;
            if (best.images && best.images.length) ar.img = best.images[0].url;
            spArtistProfile(ar);
          } else ytArtistProfile(ar);
        },
        function () { ytArtistProfile(ar); });
      return;
    }
    ytArtistProfile(ar, spBlocked() ? 'Spotify bloqueado sem Premium · perfil pelo YouTube' : 'Perfil pelo YouTube');
  }

  /* ---------- busca ---------- */
  var KEYS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('');
  function renderSearch() {
    var e = ext();
    if (searchMode === 'spotify' && (spBlocked() || !spConnected())) searchMode = 'music';
    var modes = '<div id="modes">' +
      '<div class="mode foc' + (searchMode === 'music' ? ' on' : '') + '" data-act="mode" data-id="music">Música · YouTube</div>' +
      (e.spotify && spConnected() && !spBlocked() ? '<div class="mode foc' + (searchMode === 'spotify' ? ' on' : '') + '" data-act="mode" data-id="spotify">Spotify</div>' : '') +
      (e.radio ? '<div class="mode foc' + (searchMode === 'radio' ? ' on' : '') + '" data-act="mode" data-id="radio">Rádio</div>' : '') + '</div>';
    var hist = store('cafezeira_search_history') || [], hh = ''; for (var hi = 0; hi < hist.length; hi++) hh += '<div class="mode foc" data-act="search-hist" data-id="' + esc(hist[hi]) + '">' + esc(hist[hi]) + '</div>';
    var h = (spBlocked() ? spNoticeHtml() : '') + modes + (hh ? '<div id="modes">' + hh + '</div>' : '') + '<div id="search-box">' + (searchText ? esc(searchText) : '<span class="ph">Buscar…</span>') + '<span class="cursor">|</span></div><div id="kbd">', i;
    for (i = 0; i < KEYS.length; i++) h += '<div class="key foc" data-act="key" data-k="' + KEYS[i] + '">' + KEYS[i] + '</div>';
    h += '<div class="key wide foc" data-act="key" data-k=" ">Espaço</div>' +
      '<div class="key wide foc" data-act="key" data-k="DEL">Apagar</div>' +
      '<div class="key wide foc" data-act="key" data-k="GO">Buscar</div></div>' +
      '<div id="search-results">' + resultsHtml() + '</div>';
    page.innerHTML = h; focusFirst('.key');
  }
  function resultsHtml() {
    var note = searchNotice ? '<div class="notice">' + esc(searchNotice) + '</div>' : '';
    if (!searchResults.length) return note + '<div class="srow"><small>Digite e aperte Buscar.</small></div>';
    lists.search = searchResults;
    var h = note, i;
    for (i = 0; i < Math.min(searchResults.length, 10); i++) {
      var ract = searchResults[i].kind === 'playlist' ? 'open-playlist' : searchResults[i].kind === 'album' ? 'open-album' : searchResults[i].kind === 'artist' ? 'open-artist' : 'play';
      h += '<div class="srow foc" data-act="' + ract + '" data-list="search" data-idx="' + i + '">' + esc(searchResults[i].name) +
        '<small>' + esc(searchResults[i].sub || '') + (searchResults[i].duration ? ' · ' + fmtDur(searchResults[i].duration) : '') + '</small></div>';
    }
    return h;
  }
  function doSearch() {
    if (!searchText) return;
    var hist = (store('cafezeira_search_history') || []).filter(function (x) { return x !== searchText; });
    hist.unshift(searchText); store('cafezeira_search_history', hist.slice(0, 6));
    searchNotice = '';
    var el = document.getElementById('search-results');
    if (el) el.innerHTML = '<div class="srow"><small>Buscando…</small></div>';
    function done(list) {
      searchResults = list;
      var e2 = document.getElementById('search-results');
      if (e2) { e2.innerHTML = resultsHtml(); if (list.length) focusFirst('.srow'); }
    }
    if (searchMode === 'radio') fetchStations('&name=' + encodeURIComponent(searchText), done);
    else if (searchMode === 'spotify')
      spApi('/search?type=track,album,artist,playlist&limit=10&market=BR&q=' + encodeURIComponent(searchText),
        function (d) {
          var out = spTracks(d.tracks ? d.tracks.items : [], false), i, a;
          var als = (d.albums && d.albums.items) || [];
          for (i = 0; i < als.length; i++) { a = als[i]; if (a) out.push({ kind: 'album', albumId: a.id, name: a.name,
            img: a.images && a.images.length ? a.images[0].url : '', sub: 'Álbum · ' + (a.artists && a.artists.length ? a.artists[0].name : '') }); }
          var ars = (d.artists && d.artists.items) || [];
          for (i = 0; i < ars.length; i++) { a = ars[i]; if (a) out.push({ kind: 'artist', artistId: a.id, name: a.name,
            img: a.images && a.images.length ? a.images[0].url : '', sub: 'Artista' }); }
          var pls = (d.playlists && d.playlists.items) || [];
          for (i = 0; i < pls.length; i++) { a = pls[i]; if (a) out.push({ kind: 'playlist', playlistId: a.id, name: a.name,
            img: a.images && a.images.length ? a.images[0].url : '', sub: 'Playlist · ' + (a.tracks ? a.tracks.total : 0) + ' faixas' }); }
          done(out);
        }, function () {
          /* API bloqueada/sem Premium: mesma busca, pelo YouTube. */
          searchNotice = 'Spotify bloqueado sem Premium — mostrando equivalente do YouTube (modo sem API).';
          searchMode = 'music';
          ytSearchAll(searchText, function (cands) {
            var out = [], i;
            for (i = 0; i < Math.min(cands.length, 20); i++)
              out.push({ kind: 'track', videoId: cands[i].videoId, name: cands[i].title, sub: cands[i].author,
                artist: cands[i].author, img: cands[i].img, duration: cands[i].duration * 1000, ytCand: cands[i] });
            done(out);
          });
        });
    else {
      ytSearchAll(searchText, function (cands) {
        var out = [], i;
        for (i = 0; i < Math.min(cands.length, 20); i++)
          out.push({ kind: 'track', videoId: cands[i].videoId, name: cands[i].title, sub: cands[i].author,
            artist: cands[i].author, img: cands[i].img, duration: cands[i].duration * 1000, ytCand: cands[i] });
        done(out);
      });
    }
  }

  /* ---------- extensoes (estilo Revera/Melzo) ---------- */
  function extCard(id, name, author, version, desc, tags, on, extra) {
    var spIcon = (id === 'spotify' || id === 'sync' || id === 'follow');
    return '<div class="extcard"><div class="ext-head">' + (spIcon
      ? '<img class="ext-icon ext-sp-cover" src="' + SPOTIFY_COVER + '" alt="Spotify">'
      : '<div class="ext-icon" style="' + seedGrad(name) + '">♪</div>') +
      '<div class="ext-meta"><div class="ext-name">' + esc(name) + '</div>' +
      '<div class="ext-author">por ' + esc(author) + ' · <span class="badge">' + esc(version) + '</span></div></div>' +
      '<div class="toggle foc' + (on ? ' on' : '') + '" data-act="ext-toggle" data-id="' + id + '"><span></span></div></div>' +
      '<div class="ext-status">' + (on ? 'Ativa · Em execução' : 'Desativada') + (extra ? ' · ' + esc(extra) : '') + '</div>' +
      '<div class="ext-desc">' + esc(desc) + '</div><div class="tags">' + tags + '</div></div>';
  }
  function extCatalog() {
    var e = ext(), s = sp();
    return [
      { id: 'spotify', name: 'Melzo — Spotify + YouTube', author: 'cafezl', version: 'v3.0', on: e.spotify,
        desc: 'Equivalente ao Melzo, próprio do Cafezeira: login dentro do app da TV por QR (aponte o celular, sem digitar senha aqui), playlists, curtidas, mais ouvidas, recentes, álbuns e artistas do Spotify sincronizando sozinhos, músicas do YouTube sem login, alta qualidade até 320 kbps quando a fonte permite, sem anúncio e downloads pelo botão Baixar. Aviso honesto: sem Premium do dono do app a API bloqueia (403) e vale o modo sem API — playlists públicas, YouTube, rádio e cache. Toca pelo equivalente, sem DRM.',
        tags: '<span>#melzo</span><span>#spotify</span><span>#youtube</span><span>#320kbps</span><span>#download</span>',
        extra: spBlocked() ? 'bloqueado sem Premium · modo sem API' : spConnected() ? 'conectado' + (s.user ? ' como ' + s.user : '') : 'não conectado' },
      { id: 'yt', name: 'YouTube Music equivalente', author: 'cafezl', version: 'v1.0', on: e.yt,
        desc: 'Toca o áudio equivalente do YouTube/YT Music via instâncias públicas Piped/Invidious, sem login e sem DRM. Se uma instância cair, tenta a próxima.',
        tags: '<span>#youtube-music</span><span>#streaming</span>', extra: '' },
      { id: 'radio', name: 'Rádio ao vivo', author: 'Radio Browser', version: 'v1.0', on: e.radio,
        desc: 'Rádios do Brasil e do mundo em HTTPS, prateleiras por gênero e busca por nome.',
        tags: '<span>#radio</span><span>#ao-vivo</span>', extra: '' },
      { id: 'sync', name: 'Sincronização Spotify', author: 'cafezl', version: 'v1.0', on: e.sync,
        desc: 'Mantém playlists, curtidas, mais ouvidas, recentes, álbuns e artistas sempre atualizados nesta TV, sozinho. Curtir aqui sincroniza de volta para o Spotify.',
        tags: '<span>#sync</span><span>#biblioteca</span>', extra: spBlocked() ? 'pausada: bloqueado sem Premium' : 'última ' + lastSyncStr() },
      { id: 'follow', name: 'Espelhar Spotify do celular', author: 'cafezl', version: 'v1.0', on: e.follow,
        desc: 'Espelha o que toca no celular/PC: trocou a música lá, toca aqui pelo equivalente. Não é o Spotify Connect oficial (a TV não vira dispositivo Connect).',
        tags: '<span>#spotify-connect</span><span>#celular</span>', extra: '' },
      { id: 'automix', name: 'Parecidas — continuar tocando', author: 'cafezl', version: 'v1.0', on: e.automix,
        desc: 'Quando a playlist ou o álbum acaba, continua tocando músicas parecidas para não parar o som.',
        tags: '<span>#automix</span><span>#fila</span>', extra: '' },
      { id: 'snaptube', name: 'SnapTube — baixar música', author: 'cafezl', version: 'v1.0', on: e.snaptube,
        desc: 'Baixa o equivalente da música tocando, na melhor qualidade disponível (até 320 kbps): salva em Downloads na Biblioteca e mostra QR para baixar também no celular.',
        tags: '<span>#download</span><span>#320kbps</span><span>#offline</span>', extra: downloads().length + ' baixadas' },
      { id: 'lyrics', name: 'Letras sincronizadas', author: 'LRCLIB', version: 'v1.0', on: e.lyrics,
        desc: 'Letra da música tocando no painel do Tocando agora, linha a linha.',
        tags: '<span>#letras</span>', extra: '' }
    ];
  }
  function communityExts() { return store('cafezeira_ext_community') || []; }
  function saveCommunity(list) { store('cafezeira_ext_community', list); }
  function extStoreCard(x) {
    var installed = x.community ? !!x.installed : true;
    var spStore = (x.id === 'spotify' || x.id === 'sync' || x.id === 'follow');
    return '<div class="extcard"><div class="ext-head">' + (spStore
      ? '<img class="ext-icon ext-sp-cover" src="' + SPOTIFY_COVER + '" alt="Spotify">'
      : '<div class="ext-icon" style="' + seedGrad(x.name) + '">🧩</div>') +
      '<div class="ext-meta"><div class="ext-name">' + esc(x.name) + '</div>' +
      '<div class="ext-author">por ' + esc(x.author || 'comunidade') + ' · <span class="badge">' + esc(x.version || 'comunidade') + '</span></div></div>' +
      (x.community
        ? '<div class="ext-btn foc' + (installed ? ' done' : '') + '" data-act="ext-install" data-id="' + esc(x.id) + '">' + (installed ? 'Instalada ✓' : 'Instalar') + '</div>'
        : '<div class="ext-btn done">Instalada ✓</div>') +
      '</div><div class="ext-desc">' + esc(x.desc || '') + '</div><div class="tags">' + (x.tags || '<span>#comunidade</span>') + '</div></div>';
  }
  function renderExt() {
    var e = ext();
    var seg = '<div class="segmented">' +
      '<div class="seg foc' + (extView === 'store' ? ' on' : '') + '" data-act="ext-view" data-id="store">Loja</div>' +
      '<div class="seg foc' + (extView === 'installed' ? ' on' : '') + '" data-act="ext-view" data-id="installed">Instaladas</div></div>';
    var h = '<div class="greet">Extensões</div>' + seg +
      '<div class="ext-search foc" data-act="ext-search">🔎&nbsp; ' + (extQuery ? esc(extQuery) : 'Pesquisar extensões') + '</div>';
    if (extMsg) h += '<div class="notice">' + esc(extMsg) + '</div>';
    if (extView === 'installed') {
      var cat = extCatalog(), i, cards = '';
      for (i = 0; i < cat.length; i++)
        if (!extQuery || norm(cat[i].name + ' ' + cat[i].desc).indexOf(norm(extQuery)) >= 0)
          cards += extCard(cat[i].id, cat[i].name, cat[i].author, cat[i].version, cat[i].desc, cat[i].tags, cat[i].on, cat[i].extra);
      var comm = communityExts();
      for (i = 0; i < comm.length; i++) if (comm[i].installed)
        cards += extCard('community:' + comm[i].id, comm[i].name, comm[i].author, comm[i].version || 'comunidade',
          comm[i].desc || 'Extensão da comunidade adicionada por você.', '<span>#comunidade</span>', comm[i].on !== false, comm[i].repo || '');
      h += '<div class="extgrid">' + (cards || '<div class="empty">Nenhuma extensão instalada com esse nome.</div>') + '</div>' +
        (e.spotify ? '<div class="setrow foc" data-act="sp-setup"><div class="t">' +
          (spConnected() ? 'Conta Spotify conectada' : 'Conectar Spotify') + '</div><div class="s">' +
          (spConnected() ? 'Ver conta, reconectar ou desconectar' : 'Parear pelo celular com QR') + '</div></div>' : '');
      page.innerHTML = h; focusFirst('.toggle') || focusFirst('.seg.on');
      return;
    }
    /* Loja, igual a foto do Revera, tudo em pt-BR */
    var cat2 = extCatalog(), j, storeCards = '';
    for (j = 0; j < cat2.length; j++)
      if (!extQuery || norm(cat2[j].name + ' ' + cat2[j].desc).indexOf(norm(extQuery)) >= 0) storeCards += extStoreCard(cat2[j]);
    var comm2 = communityExts();
    for (j = 0; j < comm2.length; j++)
      if (!extQuery || norm(comm2[j].name + ' ' + (comm2[j].desc || '')).indexOf(norm(extQuery)) >= 0)
        storeCards += extStoreCard({ id: comm2[j].id, name: comm2[j].name, author: comm2[j].author,
          version: comm2[j].version, desc: comm2[j].desc, community: true, installed: comm2[j].installed });
    h += '<div class="ext-about"><div class="ext-about-t">O que são extensões?</div>' +
      '<p>As extensões acrescentam ao Cafezeira o que ele não faz sozinho: letras de outras fontes, de onde vem o áudio ou o download de uma música, ferramentas que usam sua conta Spotify. Cada uma roda separada e pede permissão antes de acessar seja o que for. Adicione um repositório para explorá-las ou instale um pacote em que você confie.</p>' +
      '<div class="ext-how foc" data-act="ext-how">Como instalar extensões</div></div>' +
      '<div class="ext-sec">No GitHub <span class="badge-community">Comunidade</span></div>' +
      '<div class="ext-sec-sub">Repositórios públicos com o tópico <b>cafezeira-extension</b>, não revisados: cada um é de responsabilidade do seu autor.</div>' +
      '<div id="ext-community"><div class="loading">Procurando na comunidade…</div></div>' +
      '<div class="extgrid">' + storeCards + '</div>' +
      '<div class="ext-sec">Outras formas de instalar</div>' +
      '<div class="ext-sec-sub">O Cafezeira não verifica um repositório que você adicionar: o que instalar a partir dele é por sua conta e risco.</div>' +
      '<div class="ext-actions">' +
      '<div class="ext-action foc" data-act="ext-add-repo">Adicionar um repositório</div>' +
      '<div class="ext-action foc" data-act="ext-add-file">Instalar a partir de um arquivo</div>' +
      '<div class="ext-action foc" data-act="ext-add-addr">Instalar a partir de um endereço</div></div>';
    page.innerHTML = h; focusFirst('.seg.on');
    /* Comunidade com fallback rapido: nunca fica girando/tela vazia */
    xhrFast('https://api.github.com/search/repositories?q=topic%3Acafezeira-extension&per_page=12', 4000,
      function (d) {
        var el = document.getElementById('ext-community'); if (!el || tab !== 'ext' || extView !== 'store') return;
        var items = (d && d.items) || [], out = '', i2;
        for (i2 = 0; i2 < items.length; i2++) {
          var r = items[i2];
          out += extStoreCard({ id: 'gh:' + r.full_name, name: r.name, author: r.owner ? r.owner.login : '',
            version: 'GitHub', desc: r.description || r.full_name, community: true,
            installed: communityExts().some(function (x) { return x.id === 'gh:' + r.full_name && x.installed; }) });
        }
        el.innerHTML = out ? '<div class="extgrid">' + out + '</div>'
          : '<div class="ext-sec-sub">Ainda não há extensões da comunidade publicadas. As oficiais estão logo abaixo — ou adicione um repositório.</div>';
      },
      function () {
        var el = document.getElementById('ext-community'); if (!el || tab !== 'ext' || extView !== 'store') return;
        el.innerHTML = '<div class="ext-sec-sub">Não consegui falar com o GitHub agora. As extensões oficiais estão logo abaixo.</div>';
      });
  }
  function renderTextInput(title, hint, actName) {
    stopPoll(); backFn = function () { if (actName === 'local-create') renderLocalPlaylists(); else if (actName === 'sp-public-link') renderSpPublicAdd(); else go('ext'); };
    var h = '<div class="greet">' + esc(title) + '</div><div class="greet-sub">' + esc(hint) + '</div>' +
      '<div id="search-box" class="wide-box">' + (inputText ? esc(inputText) : '<span class="ph">Digite com o controle…</span>') + '<span class="cursor">|</span></div><div id="kbd" class="kbd-wide">', i;
    var chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-._/:?=&%'.split('');
    for (i = 0; i < chars.length; i++) h += '<div class="key foc" data-act="in-key" data-k="' + chars[i] + '">' + chars[i] + '</div>';
    h += '<div class="key wide foc" data-act="in-key" data-k="DEL">Apagar</div>' +
      '<div class="key wide foc" data-act="in-key" data-k="GO">Confirmar</div>' +
      '<div class="key wide foc" data-act="tab" data-id="ext">Voltar</div></div>';
    inputAct = actName;
    page.innerHTML = h; focusFirst('.key');
  }
  function addCommunityExt(entry, msg) {
    var list = communityExts().filter(function (x) { return x.id !== entry.id; });
    entry.installed = true; entry.on = true; list.unshift(entry); saveCommunity(list);
    extMsg = msg; extView = 'installed'; go('ext');
  }
  function confirmInput() {
    var v = inputText.replace(/^\s+|\s+$/g, '');
    if (inputAct === 'local-create') {
      var pls = localPlaylists(); pls.unshift({ name: v || 'Minha playlist', tracks: current && current.kind !== 'radio' ? [cleanTrack(current)] : [] });
      saveLocalPlaylists(pls); renderLocalPlaylist(0); return;
    }
    if (inputAct === 'ext-search') { extQuery = v; extView = 'store'; go('ext'); return; }
    if (inputAct === 'sp-public-link' || inputAct === 'yt-pl-link') {
      var items = spPublicParse(v), ytIds = ytPlaylistParse(v);
      if (!items.length && !ytIds.length) { renderSpPublicAdd('Não reconheci esse link. Cole playlist pública do Spotify ou do YouTube (youtube.com/playlist?list=…).'); return; }
      page.innerHTML = '<div class="greet">Puxando playlist…</div><div class="loading">Sem Premium, pelo link público</div>';
      importPublicPlaylists(items, function (n1) {
        importYtPlaylists(ytIds, function (n2) {
          setPref('onboarded', true); if (n2) setPref('source', 'youtube');
          if (n1 + n2) go('library'); else renderSpPublicAdd('Não consegui puxar agora. Confira se a playlist é pública e tente de novo.');
        });
      });
      return;
    }
    if (!v) { extMsg = 'Digite algo primeiro.'; go('ext'); return; }
    if (inputAct === 'ext-add-repo') {
      var full = v.replace(/^https?:\/\/(www\.)?github\.com\//i, '').replace(/\.git$/i, '').replace(/\/$/, '');
      if (full.indexOf('/') < 0) { extMsg = 'Repositório no formato dono/nome.'; go('ext'); return; }
      page.innerHTML = '<div class="greet">Adicionando repositório…</div><div class="loading">' + esc(full) + '</div>';
      xhrFast('https://api.github.com/repos/' + full, 6000, function (r) {
        if (!r || !r.full_name) { extMsg = 'Não achei esse repositório no GitHub.'; go('ext'); return; }
        addCommunityExt({ id: 'gh:' + r.full_name, name: r.name, author: r.owner ? r.owner.login : '',
          version: 'GitHub', desc: r.description || r.full_name, repo: r.full_name },
          'Repositório ' + r.full_name + ' adicionado e instalado.');
      }, function () { extMsg = 'Não consegui falar com o GitHub. Confira o nome e tente de novo.'; go('ext'); });
      return;
    }
    if (inputAct === 'ext-add-addr') {
      var url = /^https?:\/\//i.test(v) ? v : 'https://' + v;
      page.innerHTML = '<div class="greet">Instalando do endereço…</div><div class="loading">' + esc(url) + '</div>';
      xhrFast(url, 8000, function (m) {
        if (!m || !m.name) { extMsg = 'Esse endereço não devolveu um manifesto de extensão válido (JSON com nome).'; go('ext'); return; }
        addCommunityExt({ id: 'url:' + url, name: String(m.name), author: String(m.author || 'comunidade'),
          version: String(m.version || '1.0'), desc: String(m.description || m.desc || ''), repo: url },
          'Extensão ' + m.name + ' instalada.');
      }, function () { extMsg = 'Não consegui baixar desse endereço.'; go('ext'); });
    }
  }
  function renderExtFile() {
    stopPoll(); backFn = function () { go('ext'); };
    page.innerHTML = '<div class="greet">Instalar a partir de um arquivo</div><div class="about">' +
      'A TV não abre seletor de arquivos como o celular, então o caminho que funciona aqui é:<br><br>' +
      '1. Publique o manifesto da extensão (arquivo <b>.json</b> com nome, autor, versão e descrição) num repositório do GitHub ou num endereço público<br>' +
      '2. Volte e use <b>Adicionar um repositório</b> ou <b>Instalar a partir de um endereço</b><br><br>' +
      'Assim a extensão fica registrada em <b>Instaladas</b>, com liga/desliga, sem executar código de terceiros nesta TV.</div>' +
      '<div class="setrow foc" data-act="ext-add-repo"><div class="t">Adicionar um repositório</div></div>' +
      '<div class="setrow foc" data-act="ext-add-addr"><div class="t">Instalar a partir de um endereço</div></div>' +
      '<div class="setrow foc" data-act="tab" data-id="ext"><div class="t">Voltar</div></div>';
    focusFirst('.setrow');
  }
  function renderExtHow() {
    stopPoll(); backFn = function () { go('ext'); };
    page.innerHTML = '<div class="greet">Como instalar extensões</div><div class="about">' +
      'Na <b>Loja</b>, aperte <b>Instalar</b> numa extensão da comunidade, ou adicione um repositório do GitHub (dono/nome), um endereço com o manifesto .json, ou veja o caminho do arquivo.<br><br>' +
      'As extensões oficiais já vêm instaladas: ligue e desligue em <b>Instaladas</b>. Extensões da comunidade não são revisadas e não executam código de terceiros nesta TV — ficam registradas com liga/desliga.</div>' +
      '<div class="setrow foc" data-act="tab" data-id="ext"><div class="t">Voltar</div></div>';
    focusFirst('.setrow');
  }

  /* ---------- Spotify: login so por QR ----------
     A TV busca o Client ID publico do projeto em spotify-config.json
     (GitHub Pages). Se o dono ja cadastrou, o QR vai direto ao Spotify.
     Se ainda nao, o QR abre connect.html no celular: la o Client ID e
     colado uma vez (fica salvo no celular) e volta para a TV junto do
     codigo OAuth, pelo canal temporario. Nada e digitado na TV e
     nenhum segredo (Client Secret/senha) existe neste fluxo. */
  function spDisconnectAll() {
    /* Desconecta de verdade: tokens, usuario, Client ID antigo e cache.
       O proximo pareamento comeca do zero pelo link/QR novo. */
    spSave({ access: null, refresh: null, expires: 0, user: '', clientId: '',
      pkceVerifier: '', pkceTopic: '', apiBlocked: false, apiBlockedAt: 0 });
    homeCache = null; logEvent('login', 'Spotify desconectado desta TV');
    try { localStorage.removeItem('cafezeira_spcache'); } catch (e) {}
  }
  function renderSpSetup(msg) {
    stopPoll(); tab = 'ext'; renderTabs();
    backFn = function () { go('ext'); };
    var s = sp();
    var h = '<div class="greet">Spotify</div><img class="sp-setup-cover" src="' + SPOTIFY_COVER + '" alt="Spotify">';
    if (msg) h += '<div class="notice">' + esc(msg) + '</div>';
    h += spNoticeHtml();
    h += '<div class="notice">⚠️ Ser dono do app <b>não dá Premium grátis</b>: o Spotify exige Premium ativo do dono para liberar a biblioteca inteira (privadas/curtidas) em modo desenvolvimento. Sem isso, o login pode até entrar, mas a API bloqueia (403). <b>Playlist pública puxa sem Premium</b>, aqui embaixo.</div>' +
      '<div class="setrow foc" data-act="sp-public-add"><div class="t">🟢 Puxar playlists sem Premium</div><div class="s">Só playlists públicas, por QR no celular ou link — sem login</div></div>';
    if (spConnected()) {
      h += '<div class="about">Conectado' + (s.user ? ' como <b>' + esc(s.user) + '</b>' : '') +
        (spBlocked() ? '.<br>A API está bloqueada sem Premium, então a biblioteca não sincroniza agora — o que já está salvo continua tocando pelo YouTube.</div>'
          : '.<br>Playlists e curtidas estão na Biblioteca e no Início, sincronizando sozinhas. Tocar busca o equivalente no YouTube, sem DRM.</div>') +
        (spBlocked() ? '<div class="setrow foc" data-act="tab" data-id="search"><div class="t">Buscar no YouTube (sem API)</div><div class="s">Modo sem API, funciona agora</div></div>' : '') +
        '<div class="setrow foc" data-act="sp-connect"><div class="t">Reconectar com QR</div><div class="s">Novo pareamento pelo celular</div></div>' +
        '<div class="setrow foc" data-act="sp-disconnect"><div class="t">Desconectar tudo</div><div class="s">Apaga tokens, usuário e o cliente antigo desta TV</div></div>' +
        '<div class="about">Para tirar o acesso antigo também na sua conta Spotify, abra no celular:<br><b>spotify.com/account/apps</b> e remova o app antigo.<br>Link novo de conexão:<br><b>cafezl.github.io/cafezeira/connect.html</b></div>';
    } else {
      h += '<div class="about">Igual ao Revera: <b>sem digitar nada na TV</b>.<br><br>' +
        '1. Aperte <b>Conectar com QR</b> aqui embaixo<br>' +
        '2. Aponte a câmera do celular para o QR da tela<br>' +
        '3. Entre na sua conta Spotify <b>no celular</b> e autorize<br>' +
        '4. A TV puxa tudo sozinha e já sincroniza sua biblioteca</div>' +
        '<div class="setrow foc" data-act="sp-connect"><div class="t">Conectar com QR</div><div class="s">Mostra o QR para o celular</div></div>' +
        '<div class="about">Link de conexão (cole no celular se preferir):<br><b>cafezl.github.io/cafezeira/connect.html</b><br><br>Cliente antigo preso? Desconecte em <b>spotify.com/account/apps</b> e conecte de novo pelo QR.</div>';
    }
    h += '<div class="setrow foc" data-act="tab" data-id="ext"><div class="t">Voltar</div></div>';
    page.innerHTML = h; focusFirst('.setrow');
  }
  function spExchange(body, ok, fail) {
    xhr2('POST', 'https://accounts.spotify.com/api/token',
      { 'Content-Type': 'application/x-www-form-urlencoded' }, form(body),
      function (d) {
        spSave({ access: d.access_token, refresh: d.refresh_token || sp().refresh,
          expires: Date.now() + (d.expires_in || 3600) * 1000 });
        spApi('/me', function (me) {
          spSave({ user: me.display_name || me.id || '', userId: me.id || '' });
          if (me.id) store('cafezeira_sp_profile', { userId: me.id, at: 0, count: 0, total: 0 });
          homeCache = null; ok();
        }, function () { ok(); });
      }, function (status, d) { fail(status, d); });
  }
  function spConnect() {
    logEvent('login', 'Conectar Spotify: preparando QR direto na TV…');
    page.innerHTML = '<div class="greet">Spotify</div><div class="loading">Preparando o QR…</div>';
    focusFirst('.tab.active');
    var known = sp().clientId || '';
    /* Client ID publico do projeto, publicado na vitrine: quando o dono
       cadastra uma vez, todo mundo entra so pelo QR. */
    xhr(SP_CONFIG_URL + '?v=' + Date.now(), function (cfg) {
      var cid = (cfg && cfg.clientId) || known;
      if (cid) spSave({ clientId: cid });
      spPkcePair(cid || null);
    }, function () { spPkcePair(known || null); });
  }
  function pairScreen(title, qrUrl, big, lines) {
    tab = 'ext'; renderTabs(); backFn = function () { stopPoll(); go('ext'); };
    page.innerHTML = '<div class="greet">' + esc(title) + '</div><div class="pair">' +
      '<div class="pair-qr">' + qrImg(qrUrl, 380) + '</div>' +
      '<div class="pair-info">' + (big ? '<div class="pair-code">' + esc(big) + '</div>' : '') + lines +
      '<div class="pair-wait">Aguardando você no celular…</div></div></div>' +
      '<div class="setrow foc" data-act="tab" data-id="ext"><div class="t">Cancelar</div></div>';
    focusFirst('.setrow');
  }

  /* Canal temporario TV<->celular (relays ntfy + MQTT retido). */
  function pairListen(topic, gotPayload, onTimeout) {
    var RELAYS = ['https://ntfy.adminforge.de/', 'https://ntfy.mzte.de/'];
    var BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
    var done = false, tries = 0;
    function got(payload) { if (done || !payload) return; if (gotPayload(payload)) { done = true; stopPoll(); } }
    function pollRelay(base) {
      xhr2('GET', base + topic + '/json?poll=1&since=10m', null, null,
        function (d, status, text) {
          var ls = String(text || '').split('\n'), i;
          for (i = 0; i < ls.length; i++) {
            if (!ls[i]) continue;
            try { var msg = JSON.parse(ls[i]);
              if (msg.event === 'message' && msg.message) got(msg.message);
            } catch (e) {}
          }
        }, function () {});
    }
    function mqttBytes(str) { var u = unescape(encodeURIComponent(str)), a = [], i;
      for (i = 0; i < u.length; i++) a.push(u.charCodeAt(i) & 255); return a; }
    function mqttUtf(str) { var b = mqttBytes(str); return [b.length >> 8, b.length & 255].concat(b); }
    function mqttPkt(type, body) { var rl = [], n = body.length, b;
      do { b = n % 128; n = Math.floor(n / 128); if (n > 0) b |= 128; rl.push(b); } while (n > 0);
      return new Uint8Array([type].concat(rl).concat(body)); }
    function mqttListen(url) {
      var ws;
      try { ws = new WebSocket(url, 'mqtt'); } catch (e) { return; }
      ws.binaryType = 'arraybuffer';
      pairSockets.push(ws);
      var buf = [];
      ws.onopen = function () {
        ws.send(mqttPkt(0x10, mqttUtf('MQTT').concat([4, 2, 0, 60]).concat(mqttUtf('cafezeira-tv-' + topic.slice(-12)))));
        setTimeout(function () { try {
          ws.send(mqttPkt(0x82, [0, 1].concat(mqttUtf('cafezeira/pair/' + topic)).concat([0])));
        } catch (e) {} }, 600);
      };
      ws.onmessage = function (ev) {
        var data = new Uint8Array(ev.data), i;
        for (i = 0; i < data.length; i++) buf.push(data[i]);
        while (buf.length >= 2) {
          var mult = 1, len = 0, pos = 1, digit;
          do { if (pos >= buf.length) return; digit = buf[pos++]; len += (digit & 127) * mult; mult *= 128; } while (digit & 128);
          if (buf.length < pos + len) return;
          var type = buf[0] >> 4, qos = (buf[0] >> 1) & 3, body = buf.slice(pos, pos + len);
          buf = buf.slice(pos + len);
          if (type === 3 && body.length > 2) {
            var tl = (body[0] << 8) | body[1], off = 2 + tl + (qos > 0 ? 2 : 0), payload = '';
            for (i = off; i < body.length; i++) payload += String.fromCharCode(body[i]);
            try { payload = decodeURIComponent(escape(payload)); } catch (e) {}
            got(payload);
          }
        }
      };
      ws.onerror = function () {};
    }
    stopPoll();
    for (var bi = 0; bi < BROKERS.length; bi++) mqttListen(BROKERS[bi]);
    pollRelay(RELAYS[0]); pollRelay(RELAYS[1]);
    pollTimer = setInterval(function () {
      if (done) return;
      if (++tries > 120) { stopPoll(); if (onTimeout) onTimeout(); return; }
      pollRelay(RELAYS[tries % RELAYS.length]);
    }, 3000);
  }
  function renderYtPlaylistAdd(msg) {
    stopPoll(); tab = 'library'; renderTabs();
    backFn = function () { go('library'); };
    var list = ytPlaylists(), h = '<div class="greet">Playlists do YouTube ★ recomendado</div>';
    if (msg) h += '<div class="notice">' + esc(msg) + '</div>';
    h += '<div class="about">Sem login, sem Premium e sem anúncio:<br><br>' +
      '1. No YouTube do celular, abra sua playlist e copie o link<br>' +
      '2. Aperte <b>Puxar pelo celular (QR)</b> e cole os links lá (um por linha) — vale YouTube e Spotify público juntos<br>' +
      '3. A TV puxa nome, capa e faixas e toca em qualidade máxima da fonte</div>' +
      '<div class="setrow foc" data-act="yt-pl-qr"><div class="t">📱 Puxar pelo celular (QR)</div><div class="s">Cola os links das playlists no celular</div></div>' +
      '<div class="setrow foc" data-act="yt-pl-type"><div class="t">⌨️ Digitar link na TV</div><div class="s">youtube.com/playlist?list=…</div></div>' +
      shelfHtml('Suas playlists do YouTube', list, 'yt-pl') + ytPlaylistsPopularHtml() +
      '<div class="setrow foc" data-act="tab" data-id="library"><div class="t">Voltar</div></div>';
    page.innerHTML = h; focusFirst('.setrow'); fetchYtPlaylistsPopular();
  }
  function renderSpPublicAdd(msg) {
    stopPoll(); tab = 'library'; renderTabs();
    backFn = function () { go('library'); };
    var list = publicPlaylists(), h = '<div class="greet">Playlists sem Premium</div>';
    if (msg) h += '<div class="notice">' + esc(msg) + '</div>';
    h += '<div class="about">Conectar <b>só para puxar playlists</b>, sem Premium e sem login:<br><br>' +
      '1. No Spotify do celular, copie o link do seu <b>perfil</b> (open.spotify.com/user/…) — eu puxo <b>TODAS</b> as playlists públicas dele sozinho, sem Premium. Playlist solta também vale.<br>' +
      '2. Aperte <b>Puxar pelo celular (QR)</b> aqui e cole os links lá (um por linha)<br>' +
      '3. A TV puxa nome, capa e faixas de todas e atualiza sozinha ao abrir; toca pelo equivalente no YouTube, sem anúncio<br><br>' +
      'Honesto: playlist <b>privada</b>, curtidas e a biblioteca inteira não vêm por aqui — isso é a API, que exige Premium do dono do app. Ser dono não dá Premium grátis.</div>' +
      '<div class="setrow foc" data-act="sp-public-qr"><div class="t">📱 Puxar pelo celular (QR)</div><div class="s">Cola os links das playlists públicas no celular</div></div>' +
      '<div class="setrow foc" data-act="sp-public-type"><div class="t">⌨️ Digitar link na TV</div><div class="s">Link público open.spotify.com/playlist/…</div></div>' +
      (list.length ? '<div class="setrow foc" data-act="sp-public-refresh"><div class="t">↻ Atualizar playlists públicas</div><div class="s">' + list.length + ' salva(s) nesta TV</div></div>' : '') +
      shelfHtml('Já puxadas · sem Premium', list, 'sp-public') +
      '<div class="setrow foc" data-act="tab" data-id="library"><div class="t">Voltar</div></div>';
    page.innerHTML = h; focusFirst('.setrow');
  }
  function spPublicQr() {
    var topic = 'cafezeira-pl-' + randStr(32).replace(/[^A-Za-z0-9]/g, 'x');
    var qrUrl = SP_CONNECT_URL + '#playlists=' + encodeURIComponent(topic);
    pairScreen('Puxar playlists sem Premium', qrUrl, '',
      '<p>1. Aponte a câmera do celular para o QR</p>' +
      '<p>2. Cole os links das playlists do <b>YouTube ★</b> ou públicas do Spotify (um por linha)</p>' +
      '<p>3. Toque em <b>Enviar para a TV</b> — ela puxa sozinha, sem Premium</p>');
    pairListen(topic, function (payload) {
      var items = [], ytIds = [], rawLinks = payload;
      try {
        var m = JSON.parse(payload);
        if (m && m.type === 'playlists' && m.links) rawLinks = m.links.join('\n');
      } catch (e) {}
      items = spPublicParse(rawLinks); ytIds = ytPlaylistParse(rawLinks);
      if (!items.length && !ytIds.length) return false;
      var w = document.querySelector('.pair-wait');
      if (w) w.textContent = 'Links recebidos! Puxando playlists…';
      importPublicPlaylists(items, function (n1) {
        importYtPlaylists(ytIds, function (n2) {
          setPref('onboarded', true); setPref('source', n2 ? 'youtube' : 'spotify');
          if (n1 + n2) go('library');
          else renderSpPublicAdd('Recebi os links, mas não consegui puxar. Confira se as playlists estão públicas.');
        });
      });
      return true;
    }, function () { renderSpPublicAdd('Tempo esgotado. Tente de novo pelo QR.'); });
  }
  function spPkcePair(clientId) {
    var redirect = SP_DEFAULT_REDIRECT;
    var verifier = randStr(64);
    var topic = 'cafezeira-' + randStr(32).replace(/[^A-Za-z0-9]/g, 'x');
    var challenge = b64url(sha256(verifier));
    spSave({ pkceVerifier: verifier, pkceTopic: topic });
    var qrUrl, lines;
    if (clientId) {
      qrUrl = 'https://accounts.spotify.com/authorize?' + form({
        response_type: 'code', client_id: clientId, scope: SP_SCOPES,
        redirect_uri: redirect, state: topic + '.' + clientId,
        code_challenge_method: 'S256', code_challenge: challenge });
      lines = '<p>1. Aponte a câmera do celular para o QR</p>' +
        '<p>2. Entre no Spotify <b>no celular</b> e autorize</p>' +
        '<p>3. Pronto: a TV conecta e sincroniza sozinha</p>';
    } else {
      qrUrl = SP_CONNECT_URL + '#t=' + encodeURIComponent(topic) + '&c=' + encodeURIComponent(challenge);
      lines = '<p>1. Aponte a câmera do celular para o QR</p>' +
        '<p>2. No celular, toque em <b>Entrar com Spotify</b></p>' +
        '<p>3. Pronto: a TV puxa tudo sozinha, sem digitar nada aqui</p>' +
        '<p class="dim">Na primeira vez a página do celular pede uma colagem única; depois fica salvo lá.</p>';
    }
    logEvent('login', 'QR do Spotify na tela · aguardando você autorizar no celular');
    pairScreen('Entrar no Spotify', qrUrl, '', lines + logPanelHtml());
    /* Codigo so vale com a chave PKCE guardada nesta TV. */
    function gotPayload(payload) {
      if (!payload) return false;
      var code = null, cid = null;
      try { var m2 = JSON.parse(payload); code = m2.code || null; cid = m2.clientId || null; }
      catch (e) { code = payload; }
      if (!code) return false;
      if (cid) spSave({ clientId: cid });
      if (!sp().clientId) { renderSpSetup('Não veio a identificação do app. Tente de novo pelo QR.'); return true; }
      logEvent('login', 'Autorização recebida do celular · conectando…');
      var w = document.querySelector('.pair-wait'); if (w) w.textContent = 'Autorização recebida! Conectando…';
      spExchange({ grant_type: 'authorization_code', code: code, redirect_uri: redirect,
          client_id: sp().clientId, code_verifier: sp().pkceVerifier },
        function () {
          logEvent('login', spBlocked() ? 'Login entrou, mas API bloqueada sem Premium · puxando publicas + YouTube' : 'Login Spotify conectado · puxando todas as playlists');
          setPref('onboarded', true);
          if (!spBlocked()) setPref('source', 'spotify');
          go('home'); autoPullAllPlaylists('login Spotify');
        },
        function (status, d) {
          if (spIsBlock(status, d)) { spMarkBlocked(); renderSpSetup('O Spotify bloqueou o app sem Premium do dono. Modo sem API: use Buscar → Música · YouTube e rádio.'); }
          else { logEvent('erro', 'Spotify recusou a autorização · tentar de novo pelo QR'); renderSpSetup('O Spotify recusou a autorização. Tente de novo pelo QR.'); }
        });
      return true;
    }
    pairListen(topic, gotPayload, function () { logEvent('erro', 'Login Spotify: tempo esgotado aguardando o celular'); renderSpSetup('Tempo esgotado. Tente conectar de novo.'); });
  }

  /* ---------- SnapTube: baixar equivalente ---------- */
  function downloads() { return store('cafezeira_downloads') || []; }
  function localPlaylists() { return store('cafezeira_local_playlists') || []; }
  function saveLocalPlaylists(l) { store('cafezeira_local_playlists', l); }
  function cleanTrack(it) { return { kind: 'track', name: it.name, sub: it.sub, artist: it.artist, img: it.img,
    spotifyId: it.spotifyId, videoId: it.videoId, duration: it.duration, album: it.album, artistId: it.artistId, albumId: it.albumId }; }
  function renderLocalPlaylists() {
    stopPoll(); backFn = function () { go('library'); };
    var pls = localPlaylists(), h = '<div class="greet">Minhas playlists nesta TV</div>' +
      '<div class="greet-sub">Criadas aqui, sem depender da API do Spotify</div>' +
      '<div class="setrow foc" data-act="local-create"><div class="t">➕ Criar playlist</div><div class="s">Nome pelo teclado da TV</div></div>', i;
    for (i = 0; i < pls.length; i++)
      h += '<div class="setrow foc" data-act="local-open" data-idx="' + i + '"><span class="v">' + pls[i].tracks.length + ' faixas</span><div class="t">' + esc(pls[i].name) + '</div><div class="s">Abrir, tocar, enviar ao Spotify ou apagar</div></div>';
    page.innerHTML = h; focusFirst('.setrow');
  }
  function renderLocalPlaylist(idx) {
    var pls = localPlaylists(), pl = pls[idx]; if (!pl) { renderLocalPlaylists(); return; }
    stopPoll(); backFn = renderLocalPlaylists; lists['local-' + idx] = pl.tracks;
    var h = '<div class="greet">' + esc(pl.name) + '</div><div class="greet-sub">' + pl.tracks.length + ' faixas · playlist desta TV</div>' +
      '<div class="setrow foc" data-act="local-send-spotify" data-idx="' + idx + '"><div class="t">Enviar ao Spotify</div><div class="s">' +
      (spConnected() && !spBlocked() ? 'Cria a playlist na sua conta (pode pedir reconectar pelas novas permissões)' : 'Precisa Spotify conectado e API liberada (Premium do dono)') + '</div></div>' +
      '<div class="setrow foc" data-act="local-delete" data-idx="' + idx + '"><div class="t">Apagar playlist</div><div class="s">Só nesta TV</div></div><div class="tlist">', i;
    for (i = 0; i < pl.tracks.length; i++) h += rowHtml(pl.tracks[i], i, 'local-' + idx);
    page.innerHTML = h + '</div>'; focusFirst('.setrow');
  }
  function addCurrentToLocal() {
    if (!current || current.kind === 'radio') return;
    var pls = localPlaylists();
    if (!pls.length) pls = [{ name: 'Minha playlist', tracks: [] }];
    var pl = pls[0];
    pl.tracks = pl.tracks.filter(function (x) { return keyOf(x) !== keyOf(current); });
    pl.tracks.unshift(cleanTrack(current)); saveLocalPlaylists(pls);
    lyricsText = 'Adicionada em “' + pl.name + '” (Biblioteca → Minhas playlists).'; panelMode = 'lyrics'; renderNow();
  }
  function downloadCurrent() {
    if (!current) return;
    if (!ext().snaptube && !ext().spotify) { lyricsText = 'Ative a extensão Melzo ou SnapTube em Extensões para baixar.'; renderNow(); return; }
    var it = current;
    lyricsText = 'Melzo/SnapTube: buscando a melhor qualidade (até 320 kbps)…'; panelMode = 'lyrics'; renderNow();
    function got(url, bitrate) {
      var entry = { kind: 'track', name: it.name, sub: it.sub, artist: it.artist, img: it.img,
        url: url, videoId: it.videoId, spotifyId: it.spotifyId, duration: it.duration,
        bitrate: bitrate ? Math.round(bitrate / 1000) : 0 };
      var list = downloads().filter(function (x) { return keyOf(x) !== keyOf(entry); });
      list.unshift(entry); store('cafezeira_downloads', list.slice(0, 50));
      /* Tenta baixar na propria TV (API de download do Tizen); se a TV
         nao permitir, o QR abaixo baixa no celular. */
      var tvMsg = '';
      try {
        if (window.tizen && tizen.download) {
          var req = new tizen.DownloadRequest(url, 'downloads', it.name.replace(/[^A-Za-z0-9 ]/g, '') + '.m4a');
          tizen.download.start(req, { oncompleted: function () {}, onfailed: function () {} });
          tvMsg = 'Download iniciado nesta TV (pasta downloads). ';
        }
      } catch (e) {}
      backFn = function () { go('now'); };
      page.innerHTML = '<div class="greet">Download · Melzo</div><div class="pair">' +
        '<div class="pair-qr">' + qrImg(url, 380) + '</div>' +
        '<div class="pair-info"><p><b>' + esc(it.name) + '</b></p>' +
        '<p>' + tvMsg + 'Salvo em <b>Biblioteca → Downloads</b>' +
        (entry.bitrate ? ' · ' + entry.bitrate + ' kbps' : '') + '.</p>' +
        '<p>Aponte a câmera para baixar também no celular.</p>' +
        '<p class="dim">O link da fonte expira em algumas horas; se parar de tocar, baixe de novo.</p></div></div>' +
        '<div class="setrow foc" data-act="tab" data-id="now"><div class="t">Voltar</div></div>';
      focusFirst('.setrow');
    }
    if (it.url && it.kind !== 'radio') { got(it.url, (it.bitrate || 0) * 1000); return; }
    resolveTrack(it, function (res) {
      if (current !== it) return;
      if (!res) { lyricsText = 'SnapTube: não achei fonte baixável agora. Tente de novo.'; renderNow(); return; }
      it.videoId = res.videoId; got(res.url, res.bitrate);
    });
  }

  /* ---------- tocando agora ---------- */
  function clockStr() { var d = new Date(); return (d.getHours() < 10 ? '0' : '') + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes(); }
  function renderNow() {
    var st = current || { name: 'Nada tocando', sub: 'Escolha uma música ou rádio', img: '' };
    var live = !st.duration;
    var canArtist = !!currentArtistItem();
    var artistAttrs = canArtist ? ' foc" data-act="open-current-artist' : '';
    var h = '<div id="np"><div id="clock">' + clockStr() + (sleepMin ? ' · sono ' + sleepMin + ' min' : '') + '</div>' +
      '<div id="np-left">' + coverHtml(st, 'cover').replace('class="cover"',
        'id="np-cover"' + (canArtist ? ' class="foc" data-act="open-current-artist"' : '')) +
      '<div id="np-title" class="' + artistAttrs + '">' + esc(st.name) + '</div>' +
      '<div id="np-artist" class="' + artistAttrs + '">' + esc(st.sub || '') + '</div>' +
      (canArtist ? '<div id="np-artist-hint">OK na capa ou no nome abre o artista · músicas e álbuns</div>' : '') +
      (st.album ? '<div id="np-album">' + esc(st.album) + '</div>' : '') +
      '<div id="np-transport">' +
      '<div class="tbtn foc" data-act="prev">⏮</div>' +
      '<div class="tbtn seekbtn foc" data-act="seek-back"><span class="seek-ico">&#8630;</span><span class="seek-num">10</span></div>' +
      '<div class="tbtn main foc" data-act="toggle">' + (playing ? '❚❚' : '▶') + '</div>' +
      '<div class="tbtn seekbtn foc" data-act="seek-fwd"><span class="seek-ico">&#8631;</span><span class="seek-num">10</span></div>' +
      '<div class="tbtn foc" data-act="next">⏭</div>' +
      '<div class="tbtn foc" data-act="fav">' + (current && (isFav(current) || isLiked(current)) ? '♥' : '♡') + '</div>' +
      '<div class="tbtn small foc' + (shuffle ? ' on' : '') + '" data-act="shuffle">⇄</div>' +
      '<div class="tbtn small foc' + (repeatMode ? ' on' : '') + '" data-act="repeat">' + (repeatMode === 2 ? '↻¹' : '↻') + '</div></div>' +
      '<div id="np-seek"><div id="np-seek-fill"></div></div>' +
      '<div id="np-times"><span id="np-cur">' + (resolving ? 'Buscando equivalente…' : live ? 'AO VIVO' : '0:00') + '</span><span>' +
      (st.duration ? fmtDur(st.duration) + (st.bitrate ? ' · ' + st.bitrate + ' kbps · sem anúncio' : ' · sem anúncio') : st.bitrate ? st.bitrate + ' kbps' : '') + '</span></div></div>' +
      '<div id="np-right"><div id="np-tools">' +
      (canArtist ? '<div class="tool foc" data-act="open-current-artist">Ver artista</div>' : '') +
      '<div class="tool foc' + (panelMode === 'now' ? ' on' : '') + '" data-act="panel" data-id="now">Tocando agora</div>' +
      '<div class="tool foc' + (panelMode === 'lyrics' ? ' on' : '') + '" data-act="panel" data-id="lyrics">Letras</div>' +
      '<div class="tool foc' + (panelMode === 'queue' ? ' on' : '') + '" data-act="panel" data-id="queue">Fila</div>' +
      '<div class="tool foc' + (panelMode === 'connect' ? ' on' : '') + '" data-act="panel" data-id="connect">Connect</div>' +
      '<div class="tool foc" data-act="queue-next">Tocar a seguir</div>' +
      '<div class="tool foc" data-act="local-add">+ Playlist</div>' +
      '<div class="tool foc" data-act="share">Compartilhar</div>' +
      (st.artistId ? '<div class="tool foc" data-act="follow-artist">Seguir artista</div>' : '') +
      '<div class="tool foc" data-act="download">⬇ Baixar</div>' +
      '<div class="tool foc" data-act="sleep">Sono' + (sleepMin ? ' ' + sleepMin : '') + '</div>' +
      '<div class="tool foc" data-act="blackout">Tela preta</div></div>' +
      '<div id="np-panel" class="panel-' + panelMode + (prefs().lyricBig ? ' lyric-big' : '') + '">' + panelHtml() + '</div></div></div>';
    page.innerHTML = h; if (!focusKeep()) focusFirst('.tbtn.main'); updateSeek();
  }
  function panelHtml() {
    if (panelMode === 'connect') {
      var fol = ext().follow;
      return '<div class="panel-head">Connect</div>' +
        '<div class="connect-row on foc" data-act="panel" data-id="now"><span class="connect-ico">▣</span>' +
        '<span class="connect-main"><b>Esta TV · Cafezeira</b><small>' + (current ? esc(current.name) : 'Pronta para tocar') + '</small></span><span class="connect-dot">●</span></div>' +
        '<div class="connect-row foc" data-act="connect-follow"><span class="connect-ico">▭</span>' +
        '<span class="connect-main"><b>Celular / PC · espelhar Spotify</b><small>' + (fol ? 'Ligado: trocou lá, toca aqui pelo equivalente' : 'Desligado: OK liga o espelhamento') + '</small></span></div>' +
        (spConnected() ? '' : '<div class="connect-row foc" data-act="sp-connect"><span class="connect-ico">◎</span>' +
          '<span class="connect-main"><b>Conectar Spotify por QR</b><small>Sem digitar senha na TV</small></span></div>') +
        '<div class="panel-note">Não consegue ver seu dispositivo?<br>Honesto: não é o Connect oficial — a TV de 2017 não vira dispositivo Spotify. O espelhamento toca o equivalente sem anúncio.</div>';
    }
    if (panelMode === 'now') {
      var st2 = current || recents()[0] || null;
      if (!st2) return '<div class="panel-head">Tocando agora</div><span class="dim">Nada tocando ainda. Busque uma música no Início.</span>';
      return '<div class="panel-head">' + (current ? 'Tocando agora' : 'Voltar a ouvir') + '</div>' +
        '<div class="rail-cover panel-cover foc" data-act="open-current-artist">' +
        (coverFor(st2) ? '<img src="' + esc(bigImg(st2)) + '" onerror="this.style.display=\'none\'">' : '<span class="rail-cover-ph" style="' + seedGrad(st2.name) + '">&#9835;</span>') + '</div>' +
        '<div class="rail-title">' + esc(st2.name) + '</div><div class="rail-artist">' + esc(st2.artist || st2.sub || '') + '</div>' +
        lyricPreviewHtml() +
        '<div class="rail-sec">Sobre o artista</div>' +
        '<div class="rail-about foc" data-act="open-current-artist"><span><b>' + esc(st2.artist || st2.sub || st2.name) + '</b><small>OK abre músicas e álbuns</small></span></div>';
    }
    if (panelMode === 'queue') {
      if (!queue.length) return '<div class="panel-head">Fila</div><span class="dim">Fila vazia.</span>';
      var h = '<div class="panel-head">Fila</div><div class="rail-sec">Tocando agora</div>', i;
      for (i = 0; i < queue.length; i++)
        if (i === qIdx + 1) h += '<div class="rail-sec">Próximas</div>';
        h += '<div class="srow foc" data-act="playq" data-idx="' + i + '">' + (i === qIdx ? '▶ ' : '') + esc(queue[i].name) + '<small>' + esc(queue[i].sub || '') + ' · OK toca</small></div>' + '<div class="tool foc" data-act="queue-remove" data-idx="' + i + '">Remover</div>';
      return '<div class="tool foc" data-act="queue-clear">Limpar fila</div> <div class="tool foc" data-act="queue-shuffle">Embaralhar fila</div>' + h;
    }
    if (lyricsLines.length) {
      var t = audio.currentTime || 0, cur = -1, i, h2 = '';
      for (i = 0; i < lyricsLines.length; i++) if (lyricsLines[i].t <= t) cur = i;
      for (i = 0; i < lyricsLines.length; i++)
        h2 += '<div class="lyr' + (i === cur ? ' cur' : '') + '">' + esc(lyricsLines[i].text || '♪') + '</div>';
      return h2;
    }
    if (lyricsText) return esc(lyricsText).replace(/\n/g, '<br>');
    return '<span class="dim">Letras aparecem aqui quando encontradas (LRCLIB).</span>';
  }
  function updateSeek() {
    var fill = document.getElementById('np-seek-fill'), cur = document.getElementById('np-cur');
    if (!fill || !current || !current.duration) return;
    var pct = Math.min(100, audio.currentTime * 1000 / current.duration * 100);
    fill.style.width = pct + '%';
    if (cur && !resolving) cur.textContent = fmtDur(audio.currentTime * 1000);
  }
  var lastLyrSec = -1;
  setInterval(function () {
    updateSeek();
    if (tab === 'now' && panelMode === 'lyrics' && lyricsLines.length && playing) {
      var sec = Math.floor(audio.currentTime || 0);
      if (sec !== lastLyrSec) {
        lastLyrSec = sec;
        var panel = document.getElementById('np-panel');
        if (panel) {
          panel.innerHTML = panelHtml();
          var curEl = panel.querySelector('.lyr.cur');
          if (curEl) panel.scrollTop = Math.max(0, curEl.offsetTop - 300);
        }
      }
    }
  }, 500);

  /* ---------- configuracoes / sobre ---------- */
  function stats() { return store('cafezeira_stats') || { plays: 0 }; }
  function setToggle(actName, on, title, desc) {
    return '<div class="setrow foc" data-act="' + actName + '"><div class="toggle set-toggle' + (on ? ' on' : '') + '"><span></span></div>' +
      '<div class="t">' + esc(title) + '</div><div class="s">' + esc(desc) + '</div></div>';
  }
  function renderSettings() {
    var pr = prefs(), e = ext(), s = sp();
    page.innerHTML = '<div class="greet">Configurações</div><div class="greet-sub">Fácil de mexer no controle · sem anúncio · até 320 kbps</div>' +
      (updateInfo && cmpVer(updateInfo.version, effectiveVersion()) > 0
        ? '<div class="setrow foc" data-act="update-now"><span class="v">v' + esc(updateInfo.version) + '</span><div class="t">⬆️ Atualizar o Cafezeira</div><div class="s">Nova versão disponível' + (updateInfo.notes ? ': ' + esc(updateInfo.notes) : '') + ' — baixa e aplica sozinho</div></div>'
        : '<div class="setrow foc" data-act="update-check"><span class="v">v' + effectiveVersion() + '</span><div class="t">Verificar atualização</div><div class="s">Primeiro item: procura versão nova e avisa aqui; atualiza sozinho, sem baixar outro arquivo</div></div>') +
      (updateMsg ? '<div class="notice">' + esc(updateMsg) + '</div>' : '') +
      '<div class="setrow foc" data-act="setup-open"><span class="v">3 passos</span><div class="t">Configurar de novo (setup)</div><div class="s">Igual ao JOTV: conectar, visual/som e extensões, antes de abrir</div></div>' +
      '<div class="setrow foc" data-act="source-choose"><span class="v">' + (pr.source === 'youtube' ? 'YouTube ★' : spConnected() ? 'Spotify' : 'Escolher') + '</span><div class="t">Fonte de música</div><div class="s">Recomendado: YouTube, sem login e sem Premium. Spotify pelo QR fica bloqueado sem Premium do dono</div></div>' +
      '<div class="setrow foc" data-act="yt-auto"><span class="v">Automático ★</span><div class="t">Playlists do YouTube</div><div class="s">Sem login: suas playlists salvas e as populares atualizam sozinhas ao abrir. Login Google/YouTube não existe neste app/TV; aperte para atualizar agora</div></div>' +
      '<div class="setrow foc" data-act="quality"><span class="v">' + qualityLabel(pr.quality) + '</span><div class="t">Qualidade do áudio</div><div class="s">Aperte para girar: Máxima até 320 → 256 → 192 → 160 → 128 kbps. Vale na escolha da fonte da próxima música; 320 só quando a fonte entrega (YouTube costuma entregar 128–160)</div></div>' +
      '<div class="setrow foc" data-act="themes"><span class="v">' + (pr.theme === 'natal' ? '🎄 Natal' : pr.theme === 'cafezitos' ? 'Cafezitos' : 'Cafezeira') + '</span><div class="t">Temas</div><div class="s">Natal, Cafezeira (rosa, igual ao Revera) ou Cafezitos (azul e dourado)</div></div>' +
      '<div class="setrow foc" data-act="log-open"><span class="v">' + logList().length + ' registros</span><div class="t">Registro (log)</div><div class="s">O que está acontecendo: abertura, login, sincronização, atualização e erros</div></div>' +
      '<div class="setrow foc" data-act="canvas-mode"><span class="v">' + (pr.canvas === 'always' ? 'Ligado ★' : pr.canvas === 'off' ? 'Desligado' : 'Às vezes') + '</span><div class="t">Vídeo de fundo (Canvas)</div><div class="s">Ligado por padrão: clipe mudo atrás do Tocando agora sempre que houver; capa grande desfocada quando não houver. Aperte para girar Ligado → Às vezes → Desligado</div></div>' +
      '<div class="setrow foc" data-act="volume"><span class="v">' + Math.round(pr.volume * 100) + '%</span><div class="t">Volume do app</div><div class="s">Aperte para girar 20% → 100%</div></div>' +
      setToggle('set-lyricbig', pr.lyricBig, 'Letra grande', 'Letra sincronizada maior no Tocando agora') +
      setToggle('set-follow', e.follow, 'Espelhar Spotify do celular',
        'Trocou a música no celular, toca aqui pelo equivalente (não é Connect oficial)') +
      setToggle('set-automix', e.automix, 'Tocar músicas parecidas automaticamente',
        'Continua tocando músicas parecidas quando uma playlist ou álbum acaba') +
      setToggle('set-eco', pr.eco, 'Economia de energia',
        'Canvas desligado, vídeos e animações mais leves') +
      '<div class="setrow foc" data-act="blackout"><div class="t">Tela preta</div><div class="s">Apaga a tela da TV à noite enquanto a música continua. Aperte qualquer tecla do controle para acordar.</div></div>' +
      '<div class="setrow foc" data-act="sleep"><span class="v">' + (sleepMin ? sleepMin + ' min' : 'Desligado') + '</span><div class="t">Timer de sono</div><div class="s">Pausa a música depois do tempo escolhido</div></div>' +
      (spConnected()
        ? '<div class="setrow foc" data-act="signout"><div class="t">Sair da conta</div><div class="s">Cafezeira v' + effectiveVersion() + (s.user ? ' · Spotify conectado como ' + esc(s.user) : '') + (spBlocked() ? ' · bloqueado sem Premium' : '') + '</div></div>'
        : '<div class="setrow foc" data-act="sp-setup"><div class="t">Entrar com Spotify</div><div class="s">Cafezeira v' + effectiveVersion() + ' · login pelo celular com QR · sem Premium do dono, vale o modo sem API</div></div>') +
      '<div class="setrow foc" data-act="sync-now"><span class="v">' + lastSyncStr() + '</span><div class="t">Sincronizar Spotify agora</div><div class="s">' + (spBlocked() ? 'Bloqueado sem Premium — tocar aqui tenta de novo; enquanto isso, modo sem API' : 'Playlists, curtidas, recentes, álbuns e artistas') + '</div></div>' +
      '<div class="setrow foc" data-act="sync-interval"><span class="v">' + (pr.syncMin ? pr.syncMin + ' min' : 'Desligado') + '</span><div class="t">Sincronização automática</div><div class="s">De quanto em quanto tempo a TV atualiza sozinha</div></div>' +
      '<div class="setrow"><span class="v">' + stats().plays + '</span><div class="t">Músicas tocadas nesta TV</div><div class="s">Contagem local, só sua</div></div>' +
      '<div class="setrow foc" data-act="clear"><div class="t">Limpar favoritos e recentes</div><div class="s">Apaga a Biblioteca salva nesta TV (não desconecta o Spotify)</div></div>' +
      '<div class="setrow foc" data-act="about"><div class="t">Sobre o Cafezeira</div><div class="s">Versão, autoria e o que funciona nesta TV</div></div>';
    if (!focusKeep()) focusFirst('.setrow');
  }
  function renderLog() {
    tab = 'settings'; renderTabs(); backFn = function () { go('settings'); };
    page.innerHTML = '<div class="greet">Registro</div>' +
      '<div class="greet-sub">O que está acontecendo nesta TV · sem senha, sem token, sem código</div>' +
      '<div class="logpanel logpanel-full"><div id="log-live">' + logHtml(60) + '</div></div>' +
      '<div class="setrow foc" data-act="log-clear"><div class="t">Limpar registro</div><div class="s">Apaga esta lista desta TV</div></div>' +
      '<div class="setrow foc" data-act="tab" data-id="settings"><div class="t">Voltar</div></div>';
    focusFirst('.setrow');
  }
  function renderAbout() {
    tab = 'settings'; renderTabs(); backFn = function () { go('settings'); };
    page.innerHTML = '<div class="greet">Sobre</div><div class="about">' +
      '<b>Cafezeira</b> v' + effectiveVersion() + ' para Samsung Tizen TV<br>Autoria: <b>cafezl</b><br>Inspirado no Revera.<br><br>' +
      'Spotify: playlists, curtidas e mais ouvidas com login pelo celular (QR/código, sem senha na TV). ' +
      'Tocar busca a mesma música no YouTube/YT Music sem DRM (Piped/Invidious), igual ao Melzo — pode ocasionalmente pegar outra versão ou falhar se a instância cair.<br><br>' +
      'Sincronização contínua da biblioteca, seguir o que toca no celular, curtir sincronizado de volta, ' +
      'letras sincronizadas, shuffle/repeat, AutoMix, rádio ao vivo, busca, timer de sono e tela preta.<br><br>' +
      'Novidades: abre direto nas músicas do Spotify igual ao Revera, tela inicial para conectar Spotify ou usar YouTube, sem anúncio, tema Natal, Configurações fáceis logo no começo, ' +
      'auto-atualização sozinha, login Spotify só por QR, SnapTube e áudio até 320 kbps quando a fonte permite. Não conecta ao Revera por enquanto.</div>' +
      '<div class="setrow foc" data-act="tab" data-id="settings"><div class="t">Voltar</div></div>';
    focusFirst('.setrow');
  }

  /* ---------- reproducao ---------- */
  var playWatch = null, pendingCanvas = null, playAttempt = 0;
  var badTracks = {}, resolveWatch = null;
  function trackKey(it) { return keyOf(it || {}) + '|' + ((it && it.name) || ''); }
  /* NENHUMA musica fica parada sem tocar: faixa quebrada e marcada,
     pula SOZINHA p/ proxima ainda nao quebrada da fila (sem loop:
     se todas falharem, para e registra). Manual (OK do usuario)
     limpa as marcas e tenta de novo. */
  function skipBroken(it, reason) {
    if (current !== it) return;
    if (playWatch) { clearInterval(playWatch); playWatch = null; }
    if (resolveWatch) { clearTimeout(resolveWatch); resolveWatch = null; }
    stopCanvas(); pendingCanvas = null; resolving = false; playing = false;
    badTracks[trackKey(it)] = 1;
    logEvent('erro', 'Pulando automaticamente: ' + it.name + ' nao tocou (' + reason + ')');
    var i, idx = -1;
    for (i = 1; i <= queue.length; i++) {
      var cand = queue[(qIdx + i) % queue.length];
      if (cand && !badTracks[trackKey(cand)]) { idx = (qIdx + i) % queue.length; break; }
    }
    if (idx >= 0) {
      toast('Sem som nesta · pulando p/ próxima', 2200);
      logEvent('player', 'Proxima automatica: ' + queue[idx].name);
      playItem(queue[idx], queue, idx, false, true);
      return;
    }
    logEvent('erro', 'Todas as faixas da fila falharam agora · tentando parecidas');
    toast('Nenhuma da fila tocou · buscando parecidas', 2600);
    automixNext();
  }
  function audioErrText() {
    var e = audio.error, codes = { 1: 'abortado', 2: 'rede', 3: 'decode/codec', 4: 'formato nao suportado' };
    return 'codigo ' + (e ? e.code : '?') + ' (' + (e && codes[e.code] ? codes[e.code] : 'sem erro') + ')' +
      ' · rede ' + audio.networkState + ' · pronto ' + audio.readyState +
      ' · tempo ' + (Math.round((audio.currentTime || 0) * 10) / 10) + 's';
  }
  /* Falha de reproducao (erro do <audio> OU som vazio no watchdog):
     registra o motivo EXATO e troca de fonte/formato na hora. Antes o
     evento error desligava playing, o watchdog desistia e a TV ficava
     muda para sempre naquela faixa - era o "nao abre musica nenhuma". */
  function failPlayback(it, attempt, reason) {
    if (current !== it || attempt !== playAttempt) return;
    if (playWatch) { clearInterval(playWatch); playWatch = null; }
    stopCanvas(); pendingCanvas = null;
    it._emptyTries = (it._emptyTries || 0) + 1;
    it._exclude = it._exclude || {};
    if (it._host) {
      it._exclude[it._host + (it._itag ? '|itag' + it._itag : '')] = 1;
      if (it._emptyTries >= 4) it._exclude[it._host] = 1;
    }
    /* 2 formatos do mesmo video sem som: outro UPLOAD da mesma musica */
    it._vidTries = it._vidTries || {};
    if (it.videoId) {
      it._vidTries[it.videoId] = (it._vidTries[it.videoId] || 0) + 1;
      if (it._vidTries[it.videoId] >= 2) {
        it._exclude['vid|' + it.videoId] = 1;
        logEvent('player', 'Trocando de upload: ' + it.name + ' (video ' + it.videoId + ' nao tocou)');
      }
    }
    it._noCanvas = true;
    logEvent('erro', 'Sem som em ' + it.name + ': ' + reason + ' · fonte ' +
      (it._source || it._host || '?') + (it._itag ? ' itag' + it._itag : '') +
      ' · troca ' + it._emptyTries + ' de fonte/formato');
    if (it._emptyTries > 5) {
      var tries = it._emptyTries;
      it._emptyTries = 0; it._exclude = null; it._vidTries = null; it._noCanvas = false;
      skipBroken(it, tries + ' fontes/formato sem som · ' + reason);
      return;
    }
    toast('Som vazio · trocando de fonte…');
    it.url = ''; it._prefetch = null; it.ytCand = null;
    playItem(it, queue, qIdx, true);
  }
  function startAudio(url, it, videoUrl, host, source, itag) {
    var attempt = ++playAttempt;
    audio.muted = false;
    var vol = prefs().volume; if (!vol || vol < 0.2) vol = 1;
    audio.volume = vol;
    try { audio.preload = 'auto'; } catch (e) {}
    stopCanvas(); /* video+audio juntos travam a TV 2017: Canvas so depois */
    pendingCanvas = videoUrl || null;
    it._host = host || ''; it._source = source || host || ''; it._itag = itag || '';
    it._attempt = attempt;
    audio.src = url;
    try { audio.load(); } catch (e2) {}
    var pr = audio.play();
    if (pr && pr.catch) pr.catch(function (err) {
      logEvent('erro', 'play() recusado em ' + it.name + ': ' + (err && err.name ? err.name : err) +
        ' · ' + audioErrText());
    });
    playing = true;
    logEvent('player', 'Abrindo som: ' + it.name + ' · ' + (it._source || '?') +
      (itag ? ' itag' + itag : '') + (it.bitrate ? ' · ' + it.bitrate + ' kbps' : ''));
    if (playWatch) clearInterval(playWatch);
    var t0 = audio.currentTime || 0, waited = 0, lastBuf = 0, nudged = false;
    playWatch = setInterval(function () {
      if (current !== it || attempt !== playAttempt) { clearInterval(playWatch); return; }
      if ((audio.currentTime || 0) > t0 + 0.5) {
        clearInterval(playWatch); playWatch = null;
        it._emptyTries = 0; delete badTracks[trackKey(it)];
        logEvent('player', 'Som tocando: ' + it.name + ' · ' + audioErrText());
        if (pendingCanvas && !it._noCanvas) startCanvas(pendingCanvas, it);
        pendingCanvas = null;
        return;
      }
      waited += 500;
      var buf = 0;
      try { if (audio.buffered && audio.buffered.length) buf = audio.buffered.end(audio.buffered.length - 1); } catch (e) {}
      if (!nudged && waited >= 2500 && audio.readyState >= 2 && audio.paused) {
        nudged = true;
        logEvent('player', 'Som pronto mas pausado em ' + it.name + ' · apertando play de novo');
        try { var pr2 = audio.play(); if (pr2 && pr2.catch) pr2.catch(function () {}); } catch (e2) {}
      }
      /* Buffer chegando (faixa longa tipo Racionais 11min): espera ate
         12s. Sem dado nenhum: troca de fonte em 5s. Nunca parado. */
      var limit = (buf > lastBuf + 0.5 || audio.readyState >= 2) ? 30000 : 15000;
      if (buf > lastBuf) lastBuf = buf;
      if (waited < limit) return;
      failPlayback(it, attempt, 'nao avancou em ' + Math.round(limit / 1000) + 's · ' + audioErrText());
    }, 500);
  }
  function playItem(it, list, idx, isRetry, fromSkip) {
    current = it; queue = list || [it]; qIdx = idx || 0; lyricsText = ''; lyricsLines = [];
    if (resolveWatch) { clearTimeout(resolveWatch); resolveWatch = null; }
    if (!isRetry && !fromSkip) badTracks = {}; /* play manual: tenta tudo de novo */
    if (!isRetry) { it._emptyTries = 0; it._exclude = null; it._vidTries = null; it._noCanvas = false; }
    var stt = stats(); stt.plays = (stt.plays || 0) + 1; store('cafezeira_stats', stt);
    setBackdrop(it); stopCanvas(); audio.volume = prefs().volume;
    var r = recents().filter(function (x) { return keyOf(x) !== keyOf(it); });
    var saved = { kind: it.kind, name: it.name, sub: it.sub, artist: it.artist, img: it.img, url: it.url,
      spotifyId: it.spotifyId, videoId: it.videoId, duration: it.duration, album: it.album, bitrate: it.bitrate,
      artistId: it.artistId, albumId: it.albumId };
    r.unshift(saved); store('cafezeira_recents', r.slice(0, 12)); homeCache = null;
    logEvent('player', 'Tocando: ' + it.name + (it.sub ? ' · ' + it.sub : ''));
    fetchLyrics(it);
    /* URL salva de googlevideo/videoplayback expira e e presa a IP:
       nunca reutilizar; resolve fonte fresca. */
    if (it.kind !== 'radio' && it.url && /googlevideo|videoplayback/.test(it.url)) it.url = '';
    if (it.kind === 'radio' || it.url) {
      resolving = false; startAudio(it.url, it, it._noCanvas ? '' : it.videoUrl, 'radio', it.kind === 'radio' ? 'radio' : 'link salvo', '');
      updateMini(); go('now'); prefetchNext(); return;
    }
    if (it._prefetch && it._prefetch.url) {
      var pf = it._prefetch; it._prefetch = null;
      resolving = false; it.videoId = pf.videoId; it.ytTitle = pf.title;
      if (pf.bitrate) it.bitrate = Math.round(pf.bitrate / 1000);
      startAudio(pf.url, it, it._noCanvas ? '' : pf.videoUrl, pf.host, pf.source, pf.itag);
      updateMini(); go('now'); prefetchNext(); return;
    }
    if (!ext().yt) {
      go('now');
      if (queue.length > 1) { skipBroken(it, 'extensao YouTube desativada'); return; }
      resolving = false; playing = false;
      lyricsText = 'Extensão YouTube desativada: ative em Extensões para tocar faixas do Spotify.';
      logEvent('erro', 'Sem tocar: ' + it.name + ' · extensao YouTube desativada e fila com 1 faixa');
      renderNow(); return;
    }
    resolving = true; playing = false; updateMini(); go('now');
    /* Prazo p/ achar fonte: 45s (faixa longa/proxy lento nao pula rapido) */
    resolveWatch = setTimeout(function () {
      if (current === it && resolving) skipBroken(it, 'demorou mais de 45s p/ achar fonte tocavel');
    }, 45000);
    var startResolve = function () {
      resolveTrack(it, function (res) {
        if (current !== it) return;
        if (resolveWatch) { clearTimeout(resolveWatch); resolveWatch = null; }
        resolving = false;
        if (!res) { skipBroken(it, 'nenhuma fonte equivalente respondeu'); return; }
        it.videoId = res.videoId; it.ytTitle = res.title;
        if (res.bitrate) it.bitrate = Math.round(res.bitrate / 1000);
        startAudio(res.url, it, it._noCanvas ? '' : res.videoUrl, res.host, res.source, res.itag);
        if (tab === 'now') renderNow(); updateMini(); prefetchNext();
      }, it._exclude);
    };
    if (it.ytCand && !isRetry) ytStream(it.ytCand, function (st) {
      if (current !== it) return;
      if (st) { if (resolveWatch) { clearTimeout(resolveWatch); resolveWatch = null; } resolving = false; it.ytTitle = it.ytCand.title; it.videoId = st.videoId; if (st.bitrate) it.bitrate = Math.round(st.bitrate / 1000); startAudio(st.url, it, it._noCanvas ? '' : st.videoUrl, st.host, st.source, st.itag); if (tab === 'now') renderNow(); updateMini(); prefetchNext(); }
      else startResolve();
    }); else startResolve();
  }
  function prefetchNext() {
    var nxt = queue[qIdx + 1];
    if (!nxt || nxt.url || nxt._prefetch || nxt.kind === 'radio' || !ext().yt) return;
    if (nxt.ytCand) ytStream(nxt.ytCand, function (st) { if (st) nxt._prefetch = { url: st.url, bitrate: st.bitrate, videoId: st.videoId || nxt.videoId, title: nxt.ytCand.title, videoUrl: st.videoUrl || '', host: st.host, source: st.source, itag: st.itag }; });
    else resolveTrack(nxt, function (res) { if (res) nxt._prefetch = res; });
  }
  function seekBy(sec) {
    if (!current || !audio.src) { toast('Nada tocando para ' + (sec < 0 ? 'voltar' : 'avançar')); return; }
    if (!current.duration && current.kind === 'radio') { toast('Rádio ao vivo não volta nem avança'); return; }
    try {
      var t = Math.max(0, (audio.currentTime || 0) + sec);
      if (current.duration) t = Math.min(t, Math.max(0, current.duration / 1000 - 1));
      audio.currentTime = t;
      updateSeek();
      toast((sec < 0 ? 'Voltou 10s · ' : 'Avançou 10s · ') + fmtDur(t * 1000));
      logEvent('player', (sec < 0 ? 'Voltou 10s' : 'Avançou 10s') + ' em ' + current.name + ' (' + fmtDur(t * 1000) + ')');
    } catch (e) { toast('Não consegui mexer no tempo agora'); logEvent('erro', 'Falhou ' + (sec < 0 ? 'voltar' : 'avançar') + ' 10s'); }
  }
  function toggle() {
    if (!current) { go('home'); return; }
    if (playing) { audio.pause(); playing = false; if (canvasVideo) try { canvasVideo.pause(); } catch (e) {} }
    else if (audio.src) { audio.play(); playing = true; if (canvasVideo && canvasVideo.className !== 'hidden') try { canvasVideo.play(); } catch (e) {} }
    else { playItem(current, queue, qIdx); return; }
    if (tab === 'now') renderNow(); updateMini();
  }
  function step(d) {
    if (!queue.length) return;
    if (shuffle && queue.length > 1 && d > 0) {
      var n = qIdx;
      while (n === qIdx) n = Math.floor(Math.random() * queue.length);
      qIdx = n;
    } else qIdx = (qIdx + d + queue.length) % queue.length;
    playItem(queue[qIdx], queue, qIdx);
  }
  function automixNext() {
    if (!current || !ext().automix) { playing = false; if (tab === 'now') renderNow(); updateMini(); return; }
    var it = current;
    function go2(list) {
      list = (list || []).filter(function (x) { return keyOf(x) !== keyOf(it); });
      if (!list.length) { playing = false; if (tab === 'now') renderNow(); updateMini(); return; }
      queue = queue.concat(list);
      playItem(queue[qIdx + 1], queue, qIdx + 1);
    }
    if (it.artistId && spConnected() && !spBlocked())
      spApi('/artists/' + it.artistId + '/top-tracks?market=BR',
        function (d) { go2(spTracks(d.tracks, false)); }, function () { go2([]); });
    else if (it.artist || it.sub)
      ytSearchAll((it.artist || it.sub) + ' official audio', function (cands) {
        var out = [], i;
        for (i = 0; i < Math.min(cands.length, 10); i++)
          out.push({ kind: 'track', videoId: cands[i].videoId, name: cands[i].title, sub: cands[i].author,
            artist: cands[i].author, img: cands[i].img, duration: cands[i].duration * 1000, ytCand: cands[i] });
        go2(out);
      });
    else go2([]);
  }
  function updateMini() {
    var m = document.getElementById('miniplayer');
    if (!current || tab === 'now') { m.className = 'hidden'; return; }
    m.className = '';
    document.getElementById('mini-cover').innerHTML = coverFor(current) ? '<img src="' + esc(coverFor(current)) + '" onerror="this.style.display=\'none\'">' : '♪';
    document.getElementById('mini-title').textContent = current.name;
    document.getElementById('mini-sub').textContent = current.sub || '';
    document.getElementById('mini-btn').textContent = playing ? '❚❚' : '▶';
  }
  function cycleSleep() {
    var opts = [0, 15, 30, 45, 60, 90], i = opts.indexOf(sleepMin);
    sleepMin = opts[(i + 1) % opts.length];
    if (sleepTimer) clearTimeout(sleepTimer);
    if (sleepMin) sleepTimer = setTimeout(function () { audio.pause(); playing = false; sleepMin = 0; if (tab === 'now') renderNow(); updateMini(); }, sleepMin * 60000);
    if (tab === 'now') renderNow(); else if (tab === 'settings') renderSettings();
  }

  /* ---------- acoes ---------- */
  function act(el) {
    var a = el.getAttribute('data-act'), id = el.getAttribute('data-id');
    if (a === 'welcome-spotify') { logEvent('login', 'Escolheu Entrar no Spotify na tela inicial'); setPref('source', 'spotify'); setPref('onboarded', true); spConnect(); }
    else if (a === 'welcome-youtube') { logEvent('app', 'Escolheu usar YouTube sem login'); setPref('source', 'youtube'); searchMode = 'music'; if (prefs().onboarded) go('home'); else renderSetup(2); }
    else if (a === 'welcome-skip') { setPref('onboarded', true); if (!prefs().source) setPref('source', 'youtube'); go('home'); }
    else if (a === 'setup-next') renderSetup(+id || 2);
    else if (a === 'setup-theme') { setPref('theme', id); applyTheme(); renderSetup(2); }
    else if (a === 'setup-lyric') { setPref('lyricBig', !prefs().lyricBig); renderSetup(2); }
    else if (a === 'setup-ext') { setExt(id, !ext()[id]); renderSetup(3); }
    else if (a === 'setup-finish') { setPref('onboarded', true); if (!prefs().source) setPref('source', 'youtube'); logEvent('app', 'Setup concluído · abrindo o Cafezeira'); go('home'); }
    else if (a === 'source-choose') renderWelcome();
    else if (a === 'setup-open') renderSetup(1);
    else if (a === 'tab') go(id);
    else if (a === 'hero-open') {
      var hf = (lists['hero'] || [])[0];
      if (!hf) go('search');
      else if (hf.kind === 'ytplaylist') openYtPlaylist(hf);
      else if (hf.kind === 'playlist') openPlaylist(hf);
      else if (hf.kind === 'album') openAlbum(hf);
      else if (hf.kind === 'artist') openArtist(hf);
      else playItem(hf, lists['hero'], 0);
    }
    else if (a === 'quick-open') {
      var q = (lists['quick'] || [])[+el.getAttribute('data-idx')];
      if (!q) return;
      if (q.actName === 'side-liked') renderTrackList('Músicas Curtidas', spCache().liked || [], 'sp-liked');
      else if (q.actName === 'open-playlist') openPlaylist(q.item);
      else if (q.actName === 'open-yt-playlist') openYtPlaylist(q.item);
      else if (q.actName === 'local-open') renderLocalPlaylist(q.idx);
      else if (q.actName === 'play') playItem(q.item, lists['quick-rec'] || [q.item], Math.max(0, (lists['quick-rec'] || []).indexOf(q.item)));
      else if (q.actName.indexOf('tab:') === 0) go(q.actName.slice(4));
    }
    else if (a === 'play') { var l = lists[el.getAttribute('data-list')] || []; var i = +el.getAttribute('data-idx'); if (l[i]) playItem(l[i], l, i); }
    else if (a === 'open-playlist') { var l2 = lists[el.getAttribute('data-list')] || []; var j = +el.getAttribute('data-idx'); if (l2[j]) openPlaylist(l2[j]); }
    else if (a === 'open-yt-playlist') { var ly = lists[el.getAttribute('data-list')] || []; var jy = +el.getAttribute('data-idx'); if (ly[jy]) openYtPlaylist(ly[jy]); }
    else if (a === 'open-album') { var l3 = lists[el.getAttribute('data-list')] || []; var j3 = +el.getAttribute('data-idx'); if (l3[j3]) openAlbum(l3[j3]); }
    else if (a === 'open-artist') { var l4 = lists[el.getAttribute('data-list')] || []; var j4 = +el.getAttribute('data-idx'); if (l4[j4]) openArtist(l4[j4]); }
    else if (a === 'open-current-artist') openCurrentArtist();
    else if (a === 'artist-play-all') {
      var asongs = (artistProfile && artistProfile.songs) || lists['artist-songs'] || [];
      if (asongs.length) playItem(asongs[0], asongs, 0);
    }
    else if (a === 'artist-back') { if (artistProfile && artistProfile.fromNow) go('now'); else go('library'); }
    else if (a === 'shuffle') { shuffle = !shuffle; renderNow(); }
    else if (a === 'repeat') { repeatMode = (repeatMode + 1) % 3; renderNow(); }
    else if (a === 'sync-now') { autoPullAllPlaylists('manual'); }
    else if (a === 'track-more') trackMore();
    else if (a === 'shelf-all') {
      var sl = lists[el.getAttribute('data-list')] || [], stitle = id || 'Tudo';
      if (sl.length && sl[0].kind === 'track') renderTrackList(stitle, sl, el.getAttribute('data-list'));
      else renderCardGrid(stitle, sl, el.getAttribute('data-list'));
    }
    else if (a === 'update-now') { applyUpdate(); }
    else if (a === 'update-check') { updateMsg = 'Procurando atualização…'; renderSettings(); checkUpdate(true); }
    else if (a === 'update-dismiss') { if (updateInfo) store('cafezeira_update_dismissed', updateInfo.version); renderUpdateBanner(); var pf = document.querySelector('#page .foc, .tab.active'); if (pf) setFocus(pf); }
    else if (a === 'sync-interval') {
      var opts = [1, 5, 15, 30, 0], oi = opts.indexOf(prefs().syncMin);
      setPref('syncMin', opts[(oi + 1) % opts.length]); scheduleSync(); renderSettings();
    }
    else if (a === 'quality') {
      var qopts = [320, 256, 192, 160, 128], qi = qopts.indexOf(prefs().quality);
      var nq = qopts[(qi + 1) % qopts.length];
      setPref('quality', nq);
      toast('Qualidade: ' + qualityLabel(nq), 2400);
      logEvent('app', 'Qualidade do áudio: ' + qualityLabel(nq) + ' (vale na próxima música)');
      renderSettings();
    }
    else if (a === 'yt-auto') {
      store('cafezeira_yt_auto_at', Date.now());
      toast('Atualizando playlists do YouTube…', 2400);
      logEvent('sync', 'Playlists do YouTube: atualização automática pedida nas Configurações');
      autoPullAllPlaylists('configurações');
      renderSettings();
    }
    else if (a === 'themes') renderThemes();
    else if (a === 'theme-set') { setPref('theme', id); applyTheme(); renderThemes(); }
    else if (a === 'canvas-mode') {
      var co = ['always', 'sometimes', 'off'], ci2 = co.indexOf(prefs().canvas);
      setPref('canvas', co[(ci2 + 1) % co.length]);
      if (prefs().canvas === 'off') stopCanvas();
      else if (current && current.videoUrl) startCanvas(current.videoUrl, current);
      toast('Canvas: ' + (prefs().canvas === 'always' ? 'Ligado' : prefs().canvas === 'off' ? 'Desligado' : 'Às vezes'), 2000);
      renderSettings();
    }
    else if (a === 'volume') { var v = prefs().volume + 0.2; if (v > 1.01) v = 0.2; setPref('volume', Math.round(v * 10) / 10); audio.volume = prefs().volume; renderSettings(); }
    else if (a === 'set-lyricbig') { setPref('lyricBig', !prefs().lyricBig); document.body.className += ''; renderSettings(); }
    else if (a === 'seek-back') seekBy(-10);
    else if (a === 'seek-fwd') seekBy(10);
    else if (a === 'queue-next' && current) { queue.splice(qIdx + 1, 0, current); lyricsText = 'Vai tocar de novo a seguir.'; panelMode = 'queue'; renderNow(); }
    else if (a === 'queue-remove') { var ri = +el.getAttribute('data-idx'); if (ri !== qIdx) { queue.splice(ri, 1); if (ri < qIdx) qIdx--; } renderNow(); }
    else if (a === 'queue-clear') { queue = current ? [current] : []; qIdx = current ? 0 : -1; renderNow(); }
    else if (a === 'queue-shuffle') { var tail = queue.slice(qIdx + 1), si, sj, tmp; for (si = tail.length - 1; si > 0; si--) { sj = Math.floor(Math.random() * (si + 1)); tmp = tail[si]; tail[si] = tail[sj]; tail[sj] = tmp; } queue = queue.slice(0, qIdx + 1).concat(tail); renderNow(); }
    else if (a === 'local-list') renderLocalPlaylists();
    else if (a === 'local-create') { inputText = ''; renderTextInput('Criar playlist', 'Nome da playlist nesta TV', 'local-create'); }
    else if (a === 'local-open') renderLocalPlaylist(+el.getAttribute('data-idx'));
    else if (a === 'local-delete') { var pls2 = localPlaylists(); pls2.splice(+el.getAttribute('data-idx'), 1); saveLocalPlaylists(pls2); renderLocalPlaylists(); }
    else if (a === 'local-add') addCurrentToLocal();
    else if (a === 'local-send-spotify') {
      var plx = localPlaylists()[+el.getAttribute('data-idx')];
      if (!plx || !spConnected() || spBlocked()) { lyricsText = 'Spotify bloqueado/sem conexão: playlist fica salva nesta TV.'; go('now'); renderNow(); }
      else spApi('/me', function (me) {
        spApiM('POST', '/users/' + me.id + '/playlists', function (created) {
          var uris = plx.tracks.filter(function (x) { return x.spotifyId; }).map(function (x) { return 'spotify:track:' + x.spotifyId; });
          if (uris.length) spApiM('POST', '/playlists/' + created.id + '/tracks', function () { syncSpotify(true); renderLocalPlaylists(); }, function () { renderLocalPlaylists(); }, { uris: uris.slice(0, 100) });
          else renderLocalPlaylists();
        }, function () { renderLocalPlaylists(); }, { name: plx.name, public: false, description: 'Criada no Cafezeira (TV)' });
      }, function () { renderLocalPlaylists(); });
    }
    else if (a === 'follow-artist') {
      var inProfile = !!document.querySelector('.artist-head');
      var followId = (inProfile && artistProfile && artistProfile.artistId) || (current && current.artistId) || '';
      var followName = (inProfile && artistProfile && artistProfile.name) || (current && (current.artist || current.sub)) || 'Artista';
      if (!followId) { toast('Seguir precisa do artista no Spotify', 2600); }
      else if (spConnected() && !spBlocked()) spApiM('PUT', '/me/following?type=artist&ids=' + followId,
        function () {
          logEvent('app', 'Seguindo artista no Spotify: ' + followName);
          if (!inProfile && tab === 'now') { lyricsText = 'Artista seguido no Spotify.'; renderNow(); }
          else toast('Seguindo ' + followName + ' no Spotify', 2600);
        },
        function () {
          if (!inProfile && tab === 'now') { lyricsText = 'Não consegui seguir (pode pedir reconectar pelas novas permissões).'; renderNow(); }
          else toast('Não consegui seguir agora', 2600);
        });
      else if (!inProfile && tab === 'now') { lyricsText = 'Seguir artista precisa Spotify conectado e API liberada.'; renderNow(); }
      else toast('Seguir precisa Spotify conectado e API liberada', 3000);
    }
    else if (a === 'share' && current) {
      var link = current.spotifyId ? 'https://open.spotify.com/track/' + current.spotifyId
        : current.videoId ? 'https://www.youtube.com/watch?v=' + current.videoId : 'https://cafezl.github.io/cafezeira/';
      backFn = function () { go('now'); };
      page.innerHTML = '<div class="greet">Compartilhar</div><div class="pair"><div class="pair-qr">' + qrImg(link, 380) + '</div>' +
        '<div class="pair-info"><p><b>' + esc(current.name) + '</b></p><p>' + esc(current.sub || '') + '</p><p class="dim">' + esc(link) + '</p></div></div>' +
        '<div class="setrow foc" data-act="tab" data-id="now"><div class="t">Voltar</div></div>';
      focusFirst('.setrow');
    }
    else if (a === 'search-hist') { searchText = id; renderSearch(); doSearch(); }
    else if (a === 'download') downloadCurrent();
    else if (a === 'playq') { var q = +el.getAttribute('data-idx'); if (queue[q]) playItem(queue[q], queue, q); }
    else if (a === 'toggle' || a === 'mini-toggle') toggle();
    else if (a === 'prev') step(-1);
    else if (a === 'next') step(1);
    else if (a === 'fav' && current) {
      var f = favs(), was = isFav(current) || isLiked(current);
      if (was) f = f.filter(function (x) { return keyOf(x) !== keyOf(current); });
      else f.unshift(current);
      store('cafezeira_favs', f);
      spLikeSync(current, !was);
      renderNow();
    }
    else if (a === 'panel') { panelMode = id; renderNow(); }
    else if (a === 'home-filter') { if (id && id !== 'home') go(id); else { toast('Tudo: suas músicas, álbuns e recentes', 1800); } }
    else if (a === 'rail-lyrics') { panelMode = 'lyrics'; go('now'); }
    else if (a === 'rail-queue') { panelMode = 'queue'; go('now'); }
    else if (a === 'rail-connect') { panelMode = 'connect'; go('now'); }
    else if (a === 'connect-follow') {
      setExt('follow', !ext().follow); scheduleFollow();
      if (ext().follow) followTick();
      toast(ext().follow ? 'Espelhar celular/PC ligado' : 'Espelhar celular/PC desligado', 2200);
      logEvent('app', 'Connect: espelhar celular/PC ' + (ext().follow ? 'ligado' : 'desligado'));
      renderNow();
    }
    else if (a === 'sleep') cycleSleep();
    else if (a === 'blackout') document.getElementById('blackout').className = '';
    else if (a === 'clear') { store('cafezeira_favs', []); store('cafezeira_recents', []); homeCache = null; renderSettings(); }
    else if (a === 'about') renderAbout();
    else if (a === 'log-open') renderLog();
    else if (a === 'side-liked') renderTrackList('Músicas Curtidas', spCache().liked || [], 'sp-liked');
    else if (a === 'genre-search') { searchText = id || ''; searchMode = 'music'; go('search'); doSearch(); }
    else if (a === 'artist-search') { searchText = id || ''; searchMode = 'music'; go('search'); doSearch(); }
    else if (a === 'log-clear') { store('cafezeira_log', []); logEvent('app', 'Registro limpo'); renderLog(); }
    else if (a === 'mode') { searchMode = id; searchResults = []; renderSearch(); }
    else if (a === 'ext-toggle') {
      if (id && id.indexOf('community:') === 0) {
        var cid2 = id.slice(10), cl = communityExts(), ci;
        for (ci = 0; ci < cl.length; ci++) if (cl[ci].id === cid2) cl[ci].on = cl[ci].on === false;
        saveCommunity(cl); renderExt();
      } else { setExt(id, !ext()[id]); scheduleSync(); scheduleFollow(); if (id === 'follow' && ext().follow) followTick(); if (id === 'sync' && ext().sync) syncSpotify(false); renderExt(); }
    }
    else if (a === 'ext-view') { extView = id; extMsg = ''; renderExt(); }
    else if (a === 'ext-search') { inputText = extQuery; renderTextInput('Pesquisar extensões', 'Digite parte do nome e confirme', 'ext-search'); }
    else if (a === 'ext-how') renderExtHow();
    else if (a === 'ext-add-repo') { inputText = ''; renderTextInput('Adicionar um repositório', 'Formato: dono/nome do GitHub', 'ext-add-repo'); }
    else if (a === 'ext-add-addr') { inputText = ''; renderTextInput('Instalar a partir de um endereço', 'Endereço do manifesto .json da extensão', 'ext-add-addr'); }
    else if (a === 'ext-add-file') renderExtFile();
    else if (a === 'ext-install') {
      var exist = communityExts().filter(function (x) { return x.id === id; })[0];
      if (exist) { exist.installed = !exist.installed; saveCommunity(communityExts().map(function (x) { return x.id === id ? exist : x; }));
        extMsg = exist.installed ? 'Extensão instalada.' : 'Extensão desinstalada.'; renderExt(); }
      else if (id && id.indexOf('gh:') === 0) {
        var full2 = id.slice(3);
        addCommunityExt({ id: id, name: full2.split('/')[1] || full2, author: full2.split('/')[0] || '',
          version: 'GitHub', desc: full2, repo: full2 }, 'Extensão da comunidade instalada.');
      }
    }
    else if (a === 'in-key') {
      var kk = el.getAttribute('data-k');
      if (kk === 'DEL') inputText = inputText.slice(0, -1);
      else if (kk === 'GO') { confirmInput(); return; }
      else if (inputText.length < 120) inputText += kk;
      var ibox = document.getElementById('search-box');
      if (ibox) ibox.innerHTML = (inputText ? esc(inputText) : '<span class="ph">Digite com o controle…</span>') + '<span class="cursor">|</span>';
    }
    else if (a === 'set-follow') { setExt('follow', !ext().follow); scheduleFollow(); if (ext().follow) followTick(); renderSettings(); }
    else if (a === 'set-automix') { setExt('automix', !ext().automix); renderSettings(); }
    else if (a === 'set-eco') { setPref('eco', !prefs().eco); applyTheme(); homeCache = null; renderSettings(); }
    else if (a === 'signout') { spDisconnectAll(); renderSettings(); }
    else if (a === 'sp-setup') renderSpSetup();
    else if (a === 'yt-pl-add') renderYtPlaylistAdd();
    else if (a === 'yt-pl-qr') spPublicQr();
    else if (a === 'yt-pl-type') { inputText = ''; renderTextInput('Link da playlist do YouTube', 'youtube.com/playlist?list=… e confirme', 'yt-pl-link'); }
    else if (a === 'sp-public-add') renderSpPublicAdd();
    else if (a === 'sp-public-qr') spPublicQr();
    else if (a === 'sp-public-type') { inputText = ''; renderTextInput('Link da playlist pública', 'Cole/digite open.spotify.com/playlist/… e confirme', 'sp-public-link'); }
    else if (a === 'sp-public-refresh') { page.innerHTML = '<div class="greet">Atualizando…</div><div class="loading">Playlists públicas, sem Premium</div>'; refreshPublicPlaylists(function () { renderSpPublicAdd('Playlists públicas atualizadas.'); }); }
    else if (a === 'sp-connect') spConnect();
    else if (a === 'sp-disconnect') { spDisconnectAll(); renderSpSetup('Desconectado e cliente antigo apagado. Conecte de novo pelo QR/link novo.'); }
    else if (a === 'key') {
      var k = el.getAttribute('data-k');
      if (k === 'DEL') searchText = searchText.slice(0, -1);
      else if (k === 'GO') { doSearch(); return; }
      else if (searchText.length < 40) searchText += k;
      var sbox = document.getElementById('search-box');
      if (sbox) sbox.innerHTML = (searchText ? esc(searchText) : '<span class="ph">Buscar…</span>') + '<span class="cursor">|</span>';
    }
  }
  document.addEventListener('keydown', function (e) {
    var k = e.keyCode;
    /* preventDefault ANTES de qualquer acao: se algo lancar erro, a
       tecla nao vaza pro comportamento padrao da TV (sair do app). */
    if ([37, 39, 38, 40, 13, 10009, 461, 8, 415, 19, 10252, 413, 417, 412, 10233, 10232].indexOf(k) >= 0) e.preventDefault();
    var bo = document.getElementById('blackout');
    if (bo.className !== 'hidden') { bo.className = 'hidden'; exitArmAt = 0; return; }
    /* POPUP DE ATUALIZACAO = modal absoluto: seta so anda entre os
       botoes dele, OK so aperta o botao dele, Voltar so fecha ele.
       Nada aqui sai do app nem age na tela atras. */
    if (updatePopupOpen()) {
      exitArmAt = 0;
      if (updateApplying) return; /* baixando: ignora tudo */
      if (k === 37 || k === 39 || k === 38 || k === 40) move(k === 37 ? 'left' : k === 39 ? 'right' : k === 38 ? 'up' : 'down');
      else if (k === 13) {
        var ub2 = (focused && inUpdateBanner(focused)) ? focused : document.querySelector('#updatebanner .ub-btn');
        if (ub2) { setFocus(ub2); try { act(ub2); } catch (err) { logEvent('erro', 'Popup atualizar: ' + (err && err.message)); } }
      }
      else if (k === 10009 || k === 461 || k === 8) {
        if (updateInfo) store('cafezeira_update_dismissed', updateInfo.version);
        updateInfo = null; renderUpdateBanner();
        var pf2 = document.querySelector('#page .foc, .tab.active'); if (pf2) setFocus(pf2);
      }
      return;
    }
    if (k !== 10009 && k !== 461 && k !== 8) exitArmAt = 0;
    if (k === 37) move('left');
    else if (k === 39) move('right');
    else if (k === 38) move('up');
    else if (k === 40) move('down');
    else if (k === 13) { if (focused) { try { act(focused); } catch (err2) { logEvent('erro', 'OK: ' + (err2 && err2.message)); } } }
    else if (k === 10009 || k === 461 || k === 8) {
      if (false) { }
      else if (backFn) { exitArmAt = 0; var fn = backFn; backFn = null; fn(); }
      else if (tab === 'now') { exitArmAt = 0; go(fromTab); }
      else if (tab !== 'home') { exitArmAt = 0; go('home'); }
      else if (exitArmAt && Date.now() - exitArmAt <= 2500) {
        exitArmAt = 0; logEvent('app', 'Voltar duas vezes: saindo do Cafezeira');
        if (window.tizen && tizen.application) tizen.application.getCurrentApplication().exit();
      } else {
        exitArmAt = Date.now();
        toast('Clique mais uma vez para sair', 2500);
        logEvent('app', 'Voltar uma vez: clique mais uma vez para sair');
      }
    }
    else if (k === 415 || k === 19 || k === 10252) toggle();
    else if (k === 413) { audio.pause(); playing = false; if (tab === 'now') renderNow(); updateMini(); }
    else if (k === 417) seekBy(10);
    else if (k === 412) seekBy(-10);
    else if (k === 10233) step(1);
    else if (k === 10232) step(-1);
    else return;
  });
  document.addEventListener('keyup', function (e) {
    if ([13, 10009, 461, 8].indexOf(e.keyCode) >= 0) e.preventDefault();
  });
  try {
    if (window.tizen && tizen.tvinputdevice) {
      var keys = ['MediaPlay', 'MediaPause', 'MediaStop', 'MediaFastForward', 'MediaRewind', 'MediaPlayPause', 'MediaTrackNext', 'MediaTrackPrevious'];
      for (var i = 0; i < keys.length; i++) tizen.tvinputdevice.registerKey(keys[i]);
    }
  } catch (e) {}
  audio.addEventListener('stalled', function () {
    if (current && playing) logEvent('player', 'Fonte travou (stalled) em ' + current.name + ' · ' + audioErrText());
  });
  audio.addEventListener('ended', function () { stopCanvas();
    /* Acabou cedo demais = fonte quebrada, nao fim da musica: pula. */
    if (current && current.duration && current.duration > 60000 &&
        (audio.currentTime || 0) < current.duration / 1000 - 20 &&
        (audio.currentTime || 0) < 30) {
      skipBroken(current, 'acabou cedo demais aos ' + Math.round(audio.currentTime || 0) + 's');
      return;
    }
    if (repeatMode === 2 && current) { playItem(current, queue, qIdx); return; }
    if (qIdx < queue.length - 1) { step(1); return; }
    if (repeatMode === 1 && queue.length) { playItem(queue[0], queue, 0); return; }
    automixNext();
  });
  audio.addEventListener('error', function () {
    if (!current || !audio.src) return;
    failPlayback(current, current._attempt || playAttempt,
      'erro do player · ' + audioErrText());
  });
  audio.addEventListener('canplay', function () {
    if (current) logEvent('player', 'Fonte pronta (canplay): ' + current.name + ' · ' + audioErrText());
  });
  function applyTheme() {
    var theme = prefs().theme;
    document.body.className = (theme === 'cafezitos' ? 'theme-cafezitos' : theme === 'natal' ? 'theme-natal' : '') + (prefs().eco ? ' eco' : '');
    var lights = document.getElementById('xmas-lights');
    if (theme === 'natal' && !prefs().eco) {
      if (!lights) {
        lights = document.createElement('div'); lights.id = 'xmas-lights';
        var cols = ['#FF3B30', '#FFD166', '#1DB954', '#2D9CDB', '#FF2D78'], lh = '', li;
        for (li = 0; li < 48; li++) lh += '<span style="background:' + cols[li % cols.length] + '"></span>';
        lights.innerHTML = lh; document.body.appendChild(lights);
      }
      lights.className = '';
    } else if (lights) lights.className = 'hidden';
    var colors = { rosa: '#FF2D78', roxo: '#7C3AED', verde: '#1DB954', azul: '#2D9CDB' };
    var c = theme === 'cafezitos' || theme === 'natal' ? '#FFD166' : (colors[prefs().accent] || colors.rosa);
    var st = document.getElementById('accent-style');
    if (!st) { st = document.createElement('style'); st.id = 'accent-style'; document.head.appendChild(st); }
    st.textContent = '.tbtn.main,#mini-btn,#np-seek-fill{background:' + c + '!important}' +
      '#np-artist,.tool.on,.mode.on,.pair-code,.setrow .v,.about b{color:' + c + '!important}';
  }
  function renderThemes() {
    tab = 'settings'; renderTabs(); backFn = function () { go('settings'); };
    var cur = prefs().theme;
    function card(id, name, desc, cls) {
      return '<div class="themecard foc' + (cur === id ? ' sel' : '') + '" data-act="theme-set" data-id="' + id + '">' +
        '<div class="theme-prev ' + cls + '"><span class="tp-tab"></span><span class="tp-cover"></span><span class="tp-cover"></span><span class="tp-cover"></span></div>' +
        '<div class="theme-name">' + name + (cur === id ? ' ✓' : '') + '</div><div class="theme-desc">' + desc + '</div></div>';
    }
    page.innerHTML = '<div class="greet">Temas</div><div class="greet-sub">Escolha o visual do Cafezeira</div><div class="themegrid">' +
      card('natal', '🎄 Natal', 'Verde, vermelho e dourado com pisca-pisca', 'prev-natal') +
      card('cafezeira', 'Cafezeira', 'Preto e rosa #FF2D78, igual ao Revera', 'prev-cafezeira') +
      card('cafezitos', 'Cafezitos', 'Azul-marinho e dourado, da vitrine Cafezitos', 'prev-cafezitos') +
      '</div><div class="setrow foc" data-act="tab" data-id="settings"><div class="t">Voltar</div></div>';
    focusFirst('.themecard.sel') || focusFirst('.themecard');
  }
  if (!prefs().xmas) { setPref('theme', 'natal'); setPref('xmas', true); }
  if (!store('cafezeira_canvas_v23')) { store('cafezeira_canvas_v23', true); setPref('canvas', 'always'); logEvent('app', 'Canvas ligado por padrão'); }
  if (spConnected() && spBlocked() && prefs().source !== 'youtube') { setPref('source', 'youtube'); logEvent('app', 'Spotify bloqueado sem Premium · fonte recomendada: YouTube'); }
  if (!store('cafezeira_lyricbig_v15')) { setPref('lyricBig', true); store('cafezeira_lyricbig_v15', true); }
  applyTheme();
  logEvent('app', 'Cafezeira v' + effectiveVersion() + ' abriu · ' + (spConnected() ? (spBlocked() ? 'Spotify conectado, bloqueado sem Premium' : 'Spotify conectado') : 'Spotify ainda não conectado'));
  function handlePreviewCard() {
    try {
      if (!window.tizen || !tizen.application) return;
      var req = tizen.application.getCurrentApplication().getRequestedAppControl();
      if (!req || !req.appControl || !req.appControl.data) return;
      var data = req.appControl.data, txt = '', i, j;
      for (i = 0; i < data.length; i++) {
        var vals = data[i].value || [];
        for (j = 0; j < vals.length; j++) txt += ' ' + vals[j];
      }
      var m = /"(?:screen|tab)"\s*:\s*"(home|search|library|ext|now|settings)"/.exec(txt) ||
        /\b(home|search|library|ext|now|settings)\b/.exec(txt);
      if (m) { logEvent('app', 'Cartão do Smart Hub abriu: ' + m[1]); go(m[1]); }
    } catch (e) {}
  }
  window.addEventListener('appcontrol', handlePreviewCard);
  if (!store('cafezeira_setup_v21')) { store('cafezeira_setup_v21', true); renderSetup(1); }
  else if (spConnected() || prefs().onboarded) go('home'); else renderWelcome();
  handlePreviewCard();
  if (spConnected() && spBlocked()) syncBadge('Spotify sem Premium · playlists públicas pelo embed');
  else if (spConnected()) { syncBadge('Spotify sincronizado ' + lastSyncStr()); syncSpotify(false); }
  scheduleSync(); scheduleFollow();
  /* YouTube automatico ao abrir (sem login Google nesta TV):
     populares sempre; salvas repuxam sozinhas no maximo a cada 6h
     p/ nao pesar (playlist de 3000+ pagina ate acabar). */
  fetchYtPlaylistsPopular();
  (function () {
    var last = store('cafezeira_yt_auto_at') || 0;
    var ids = ytPlaylists().map(function (x) { return x.ytPlaylistId; }).filter(Boolean);
    if (ids.length && Date.now() - last > 6 * 60 * 60 * 1000) {
      store('cafezeira_yt_auto_at', Date.now());
      logEvent('sync', 'Playlists do YouTube salvas atualizando sozinhas ao abrir');
      importYtPlaylists(ids, function (n) {
        if (n) logEvent('sync', n + ' playlist(s) do YouTube atualizada(s) automaticamente');
      });
    }
  })();
  (function () {
    var prof = spProfile();
    if (prof.userId && Date.now() - (prof.at || 0) > 60 * 60 * 1000)
      importPublicProfile(prof.userId, function (n) { if (n) rerenderPreservingFocus(); });
  })();
  checkUpdate(false);
  setInterval(function () { checkUpdate(false); }, 30 * 60 * 1000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) syncIfStale(); });
})();
