<div align="center">

# ☕ Cafezeira

### Música na sua Samsung Tizen TV, sem TV Box

**Spotify por QR · 320 kbps · SnapTube · Temas · Rádio · Letras**

![Tizen](https://img.shields.io/badge/Samsung%20Tizen-3.0%2B-FF2D78?style=for-the-badge)
![Versão](https://img.shields.io/badge/vers%C3%A3o-0.6.0-000000?style=for-the-badge)
![Licença](https://img.shields.io/badge/c%C3%B3digo-aberto-FF2D78?style=for-the-badge)

🌐 **[Página do projeto](https://cafezl.github.io/cafezeira/)**

</div>

---

## O que é

O **Cafezeira** é um aplicativo de música para **Samsung Smart TV (Tizen)**,
inspirado no Revera: fundo preto, rosa `#FF2D78`, abas flutuantes em pílula,
prateleiras de capas, player em tela cheia com letras e fila, timer de sono
e tela preta — tudo navegável pelo controle remoto, inclusive em TVs antigas
(Tizen 3.0 / Chromium M47, HTML/CSS/JS ES5 puro).

Autoria: **cafezl**.

## ✨ Recursos

| Recurso | Como funciona |
|---|---|
| 📱 **Login Spotify só por QR** | Aponte a câmera, entre no celular e a TV puxa tudo sozinha. Nada é digitado na TV. |
| 🎧 **Spotify sincronizado** | Playlists, curtidas, mais ouvidas, recentes, álbuns e artistas atualizando sozinhos na TV (cache local + sync contínuo). Curtir na TV sincroniza de volta. |
| ⬇️ **SnapTube** | Baixa o equivalente da música tocando na melhor qualidade: Biblioteca → Downloads + QR para baixar no celular. |
| 🧩 **Loja de extensões** | **Loja / Instaladas** com busca, comunidade no GitHub (tópico `cafezeira-extension`) e adicionar por repositório, arquivo ou endereço — igual ao Revera, tudo em pt-BR. |
| ⚙️ **Configurações** | Spotify Connect e controle pelo celular, músicas parecidas, economia de energia, tela preta, timer de sono e sair da conta. |
| ⚡ **Início sem tela branca** | Hero e atalhos na hora; skeleton por no máximo 2,5s com fallback rápido se a rede demorar. |
| 🎨 **Temas** | **Cafezeira** (preto e rosa, igual ao Revera) e **Cafezitos** (azul-marinho e dourado), em Configurações → Temas. |
| 📲 **Seguir o Spotify** | Espelha na TV o que está tocando no celular/PC, pelo equivalente. |
| ▶️ **YouTube equivalente até 320 kbps** | Ao tocar uma faixa, busca a mesma música no YouTube/YouTube Music e toca a melhor fonte disponível, até 320 kbps, sem login e sem DRM. |
| 📻 **Rádio ao vivo** | Estações do Brasil por gênero (Radio Browser), só streams HTTPS. |
| 🎤 **Letras sincronizadas** | Linha atual destacada e rolando no player (LRCLIB). |
| 🔀 **Shuffle / repeat / AutoMix** | Fila inteligente que continua com o mesmo artista quando acaba. |
| 🔌 **Extensões** | Aba de extensões com liga/desliga, estilo Revera. |
| ❤️ **Favoritos e recentes** | Salvos na própria TV. |
| 🔍 **Busca** | Teclado na tela, modos Música · YouTube / Spotify / Rádio. |
| 🌙 **Timer de sono + tela preta** | Para ouvir sem a tela acesa. |

> **Honesto:** o Spotify não libera login por código de TV para apps comuns.
> O Cafezeira usa OAuth PKCE com QR: você autoriza no celular e a TV conecta
> sozinha. Nenhuma senha passa pela TV e os tokens ficam só no armazenamento
> local dela. A reprodução é pelo equivalente no YouTube, não pelo Spotify —
> conta gratuita serve.

## 📺 Instalação

Pré-requisitos: PC na mesma rede da TV, modo desenvolvedor ligado na TV
(**Apps → 1 2 3 4 5** no controle, cadastre o IP do PC em *Host PC IP* e
reinicie a TV) e o [Tizen Studio](https://developer.tizen.org/development/tizen-studio/download)
com as extensões de TV e certificado.

1. Crie um perfil de certificado **Tizen** no Certificate Manager
   (em TVs de 2017, use o distribuidor antigo, sem `-new` no nome do arquivo;
   certificado Samsung pode falhar com `install failed[118]`).
2. Gere o pacote a partir da pasta `app/` (ou baixe o `.wgt` da release,
   quando houver) e assine com o seu perfil:

```bat
tizen package -t wgt -s SEU_PERFIL -- Cafezeira-Tizen-v0.6.0.wgt
```

3. Conecte e instale (troque `IP_DA_TV` e `MODELO_DA_TV` pelos da sua TV):

```bat
sdb connect IP_DA_TV:26101
tizen install -n Cafezeira-Tizen-v0.6.0.wgt -t MODELO_DA_TV
```

Instalar uma versão nova **atualiza por cima** (mesmo pacote
`Cafezeira1.Cafezeira`), sem perder favoritos e recentes.

## 🎧 Conectar o Spotify (só QR)

1. Na TV: **Extensões → Conectar Spotify → Conectar com QR**.
2. Aponte a câmera do celular para o QR e entre na página oficial do Spotify.
3. Autorize — a TV conecta sozinha e sincroniza sua biblioteca.

Como funciona por baixo: o Spotify exige um *app* registrado para liberar o
login (é assim com todo app de terceiros; o Revera contorna usando a sessão
do web player, que não existe numa TV Tizen antiga). O Cafezeira resolve sem
você digitar nada na TV:

- Se o dono do projeto cadastrou o **Client ID público** em
  [`spotify-config.json`](spotify-config.json), o QR vai direto ao Spotify.
- Se ainda não, o QR abre [`connect.html`](connect.html) no celular, onde o
  Client ID é colado **uma vez** (fica salvo no celular) e devolvido à TV
  junto da autorização. Depois disso, é só QR.

Client ID não é senha; nenhum Client Secret é usado. Os tokens ficam só no
armazenamento local da TV e o código de autorização só vale junto da chave
PKCE guardada nela.

## 🗂️ Estrutura

```
app/            código do app Tizen (config.xml, index.html, css/, js/)
companion/      páginas de conexão/retorno do Spotify
index.html      vitrine do projeto (GitHub Pages)
connect.html    página que o QR da TV abre no celular
spotify-callback.html   retorno do OAuth publicado no Pages
spotify-config.json     Client ID público do projeto (preencher uma vez)
```

## ⚠️ Limitações

- Sem login Spotify/YouTube Music nativo: TVs Tizen antigas não têm a
  WebView moderna/DRM que isso exige. Por isso o equivalente via YouTube.
- O equivalente pode ocasionalmente pegar outra versão da música ou falhar
  se as instâncias públicas bloquearem.
- App em modo desenvolvimento do Spotify aceita até 25 usuários cadastrados
  no dashboard do seu app.

---

<div align="center">

Feito por **cafezl** · Inspirado no Revera

</div>
