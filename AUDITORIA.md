# Auditoria Cafezeira × Revera × Spotify (2026-12-23, v0.10.0)

App: Samsung Tizen 2017 (Chromium M47, ES5). Revera: Android/Android TV/
Wear OS (Kotlin/Compose), sem versão Tizen. Autoria Cafezeira: cafezl,
só inspirado no Revera.

## Pedidos do Uriel — estado

| Pedido | Estado | Onde / por quê |
|---|---|---|
| Sem anúncio | ✅ | Áudio equivalente direto (Piped/Invidious), sem vídeo/anúncio. Depende de instâncias públicas, que podem cair. |
| 320 kbps | ⚠️ teto, não garantia | YouTube público entrega AAC 128 kbps (itag 140) e raramente 256; 320 nativo não existe nessa fonte. O app escolhe a melhor até 320 e mostra o bitrate real. Spotify Premium 320/lossless exige player oficial com DRM, que a TV 2017 não roda. |
| Letra | ✅ | LRCLIB sincronizada linha a linha + busca reserva (v0.9). Spotify não tem API pública de letras (oficial é Musixmatch licenciada). Catálogo LRCLIB pode faltar em música nacional menos popular. |
| Capa | ✅ | Spotify até 640×640; YouTube hqdefault; v0.9 capa grande desfocada no fundo. Capa maior que 640 não é oficial. |
| Vídeo de fundo às vezes | ✅ v0.9 | Canvas do Spotify não tem API pública. Equivalente: clipe do YouTube mudo atrás do Tocando agora (Às vezes/Sempre/Desligado em Configurações), até 720p, desligado no modo eco. Sincronia é aproximada (dois streams). |
| App completo igual Revera | ⚠️ parcial | Ver listas abaixo. |

## Implementado na v0.10.0 (via update.json)

Spotify **só para puxar playlists, sem Premium**: playlist pública entra
por QR no celular (cola os links em `connect.html#playlists=…`) ou link
digitado na TV. Título/capa pelo **oEmbed oficial** (sem chave, CORS
liberado) e faixas pelo **JSON público da página embed**
(`open.spotify.com/embed/playlist/<id>`, `__NEXT_DATA__`, até ~100
faixas), tocando pelo equivalente no YouTube. Playlist já salva no cache
abre pelo embed mesmo com a API bloqueada (403). Limites honestos: só
pública; privada/curtidas/biblioteca inteira seguem exigindo a Web API,
que em modo desenvolvimento pede Premium ativo do **dono** do app — e
ser dono não dá Premium grátis. O embed pode mudar de formato; nesse
caso cai para o equivalente no YouTube pelo nome.

## Implementado na v0.9.0 (via update.json, sem baixar outro arquivo)

Vídeo de fundo às vezes, capa desfocada, letra com reserva, -10s/+10s,
volume do app, letra grande, fila editável (remover/limpar/embaralhar/
tocar a seguir), playlists locais nesta TV + enviar ao Spotify, seguir
artista, compartilhar por QR, histórico de busca, pré-carregar a próxima
(quase sem pausa), nomes honestos (Espelhar Spotify ≠ Connect oficial;
Parecidas ≠ AutoMix DJ). Novos escopos Spotify (seguir/criar playlist)
pedem reconectar uma vez pelo QR.

Já tinha: abrir direto nas músicas, conectar Spotify/YouTube, sync
contínua, curtir sincronizado, busca mista, álbuns/artistas/playlists,
rádio, SnapTube, temas (Natal/Cafezeira/Cafezitos), timer de sono, tela
preta, shuffle/repeat, parecidas, Loja/Instaladas de extensões,
auto-atualização com botão.

## O que falta e dá para fazer depois (viável na Tizen 2017)

- Browse/lançamentos e página de artista/perfil/recap mais completas
  (depende da API Spotify liberada).
- Editar playlist do Spotify (renomear/remover faixa/ordenar), salvar
  álbum, pastas só leitura.
- Crossfade simples com dois áudios; velocidade 0,5–2×; loop A-B.
- Tradução/romanização de letra; letra palavra a palavra quando a
  fonte tiver; registrar app no LRCLIB p/ rate limit maior.
- Temas por JSON/wallpaper de imagem; shuffle sem repetir até acabar.
- Podcasts básico (RSS/API, ±15s, velocidade).
- Diagnóstico em 1 toque; capa quadrada via iTunes 600+ sem Spotify.
- Equalizador: WebAudio existe no M47, mas CORS do stream pode
  silenciar — só depois de teste na TV real.

## O que não dá nesta TV / nesta conta (e por quê)

- **Spotify oficial tocando e contando play, Canvas oficial, Connect
  oficial/Jam/Cast, YouTube Music com login:** exigem WebView moderna +
  DRM/SDK oficial; Chromium M47 de 2017 não roda. Revera faz isso no
  Android com Web Player oculto.
- **Biblioteca Spotify sincronizando hoje:** app em modo
  desenvolvimento exige Premium ativo do dono do app + allowlist de até
  5 usuários; sem isso, 403 e vale o modo sem API (YouTube/rádio/
  cache/playlists locais). Quota estendida exige organização com
  250 mil usuários/mês — inviável p/ app pessoal. Recomendações,
  related artists, audio features e preview foram removidos da API
  para apps novos.
- **320 kbps/lossless de verdade:** fonte YouTube não entrega; ver acima.
  Opus ~160 kbps pode não tocar na MU6100 (spec 2017 não lista Opus);
  padrão seguro é AAC 128.
- **AutoMix DJ do Revera** (batida/tom, 2 decks): CPU/ES5 da TV não
  aguenta análise; só fade/parecidas.
- **Downloads offline confiáveis/criptografados/FLAC sincronizados:**
  espaço da TV é ~20 MB livres e link da fonte expira; SnapTube salva
  URL + QR e tenta baixar o arquivo.
- **Extensões de terceiros executando código** estilo Revera: risco e
  desempenho; hoje só registro com liga/desliga, oficiais executam.
- **Wear OS, Android Auto, widget, notificação, PiP:** não existem na TV.
- **Código fechado:** auto-update gratuito usa GitHub Pages público e
  JS de Tizen sempre pode ser extraído do .wgt; fechar quebraria a
  atualização sozinha.

Fontes: docs públicos do Revera (revera.caruno.wtf/carunodev/Revera),
Spotify for Developers (quota modes), LRCLIB, spec de mídia Samsung
2017, docs Piped/Invidious.
