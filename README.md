<div align="center">

<img src="./assets/banner.png" alt="iPPod — Hardware clássico para front-end moderno" width="100%" />

# `:P` iPPod
### **Design Engineer // Pedro Paulo (Pepe)**

![Model](https://img.shields.io/badge/MODEL-A127--Y2K-00f0ff?style=for-the-badge&labelColor=090d16)
![Storage](https://img.shields.io/badge/STORAGE-127GB-39ff14?style=for-the-badge&labelColor=090d16)
![Interface](https://img.shields.io/badge/DOCK-30--PIN_USB_2.0-ff007f?style=for-the-badge&labelColor=090d16)
![Engine](https://img.shields.io/badge/WEBGL-THREE.JS_%2B_R3F-3b82f6?style=for-the-badge&labelColor=090d16)

[Experiência 3D](https://ippod.vercel.app) · [Versão Rápida](https://ippod.vercel.app/rapido) · [English](https://ippod.vercel.app/en)

<p align="center">
  <i>"Desenho e construo produtos digitais com identidade própria, da direção de arte ao deploy."</i>
</p>

</div>

---

## 💿 01. SYSTEM OVERVIEW // O PROJETO

O **iPPod** é um portfólio interativo tridimensional inspirado nos clássicos tocadores de música portáteis e na estética cromada dos anos 2000 (**Y2K**). Em vez de uma página estática tradicional, toda a experiência acontece dentro (e ao redor) de um dispositivo portátil renderizado em tempo real no navegador.

Quando desligado no Desktop, o **iPPod** flutua em um estúdio 3D onde pode ser girado em 360°, trocado de cor e customizado com adesivos holográficos que dobram na curvatura da carcaça e reagem à luz. Ao apertar **`[P]`** (ou o botão físico de *Power* na lateral do chassi), a câmera aproxima o dispositivo, o sistema executa a sequência de boot `:P` e libera a navegação completa pela **Click Wheel**.

Para leitura imediata existe a **Versão Rápida** em [`/rapido`](https://ippod.vercel.app/rapido): um encarte editorial 100% tipográfico, no formato de *lyric book*, com todas as faixas, a ficha técnica e o contato direto, sem 3D. A mesma página existe em inglês em [`/en`](https://ippod.vercel.app/en).

> *O iPPod é um projeto pessoal, sem fins lucrativos, inspirado nos tocadores de música portáteis dos anos 2000. Não possui vínculo, afiliação ou endosso da Apple Inc.*

---

## ⚡ 02. HARDWARE & FIRMWARE SPECS // FUNCIONALIDADES

* **Chassi 3D & Gravação a Laser:** Carcaça metálica modelada em tempo real com iluminação de estúdio, botões físicos de energia e volume e gravação traseira em relevo com o selo `:P`, **iPPod** e capacidade **127GB**.
* **Cartela de Adesivos Holográficos:**
  * **Desktop:** Cartela interativa estilo anos 2000 ancorada no canto inferior esquerdo. Ao puxar um adesivo (*peel-off*), você pode arrastá-lo e colá-lo em qualquer parte livre da frente, do verso ou das bordas. O adesivo acompanha a curvatura do chassi, dobra nas quinas sem nunca invadir o visor LCD e tem brilho iridescente com verniz.
  * **Mobile:** No primeiro acesso, o aparelho ganha uma cor sorteada e uma colagem exclusiva de adesivos ao redor da *Click Wheel* e na moldura da tela, que fica salva como a identidade única daquele iPPod.
* **6 Acabamentos Metálicos:** Troca instantânea de chassi, com a escolha salva no navegador, entre *Grafite*, *Prata*, *Azul*, *Verde*, *Rosa* e *Vermelho*.
* **Minha Playlist + Entrada P2:** Ao abrir **Minha Playlist** no Desktop, o iPPod recua com um *zoom out*, um plugue P2 estilo EarPods com ponta cromada sobe de baixo da tela e encaixa com um clique na entrada de fone. Em seguida o aparelho volta com *zoom in* já na tela da playlist, de onde o visitante abre a playlist no **Spotify**. O cabo continua plugado e pendurado enquanto se navega pelos menus. No Mobile, a tela abre direto com o botão do Spotify.
* **Modo de Visualização com a Tela Ligada:** Com o iPPod ligado, a tecla **`[V]`** afasta a câmera e libera o giro livre do chassi mantendo o LCD aceso exatamente na tela em que você parou. A Click Wheel e a navegação ficam travadas para evitar cliques acidentais, a troca de cor continua ativa e, ao apertar **`[V]`** de novo, o aparelho volta suavemente para a frente.
* **Barra de Status & Controles do Estúdio:** Dica contextual no canto superior esquerdo, assinatura *Powered by Pedro Paulo* no canto superior direito e uma barra de atalhos em alumínio escovado na base da tela enquanto o aparelho está ligado.
* **Dual View Responsiva:** Palco WebGL 3D completo no Desktop e aparelho virtual em tela cheia no Mobile, com gestos circulares de toque na *Click Wheel*.
* **Versão Rápida (`/rapido` e `/en`):** Encarte tipográfico pré-renderizado em português e inglês, organizado como o *lyric book* de um álbum, com quatro faixas em destaque, as demais separadas por disco, ficha técnica, nota do autor e links de contato.

---

## 🎛️ 03. CONTROLES & NAVEGAÇÃO

| Ação | Atalho de Teclado (Desktop) | Click Wheel / Hardware |
| :--- | :---: | :---: |
| **Ligar / Desligar Sistema** | `Tecla P` | Botão de energia na lateral do chassi / Qualquer botão da Click Wheel (quando desligado) |
| **Modo de Visualização (entrar / sair)** | `Tecla V` | — |
| **Navegar na Lista** | `↑` / `↓` | Girar a Click Wheel (ou botões `\|<<` e `>>\|`) |
| **Cover Flow dos Discos** (em *Meus Projetos*) | `←` / `→` | Girar a Click Wheel (ou botões `\|<<` e `>>\|`) |
| **Selecionar / Abrir Item** (em *Minha Playlist*, abre o Spotify) | `→` ou `Enter` | Botão Central da Click Wheel |
| **Voltar ao Menu Anterior** | `←`, `Backspace` ou `Esc` | Botão `MENU` (topo da Click Wheel) |
| **Abrir a Playlist no Spotify** (na tela *Minha Playlist*) | `Espaço` | Botão `▶\|\|` (base da Click Wheel) |
| **Volume (`+10%` / `-10%`)** | — | Botões laterais esquerdos do chassi 3D |

---

## 💽 04. DISCOGRAFIA // FAIXAS NO SISTEMA (`12 TRACKS`)

1. **`CD-01 // BILLS`** — *bills.*: Tira as contas da casa da planilha e divide tudo de forma proporcional à renda de cada morador. Parcelas, assinaturas e vencimentos ficam num só lugar, com lembretes por e-mail.
2. **`CD-02 // AURA`** — *aura*: Escolha uma música, duas ou três: o som e as cores da capa viram luz viva, um arquétipo e um cartão para compartilhar. A mesma escolha gera sempre a mesma aura, e não precisa de cadastro.
3. **`CD-03 // GAP`** — *gap[ ]*: Editor para quem quer fazer colagem com cara de zine sem brigar com camadas e modelos prontos. Você recorta a foto, e o pedaço que saiu vai parar no meio da frase.
4. **`CD-04 // MEDIA`** — *media .*: Conceito de painel para quem quer ver os próprios gostos culturais reunidos. Parte do que você costuma ouvir e junta música, cinema e referências visuais.
5. **`CD-05 // LP-PRO`** — *landingPPage*: Modelo de landing page para profissionais como médicos, advogados e arquitetos. O visual é enxuto, e as animações em GSAP acompanham a rolagem.
6. **`CD-06 // ZINE`** — *Zine*: Transforma até 8 fotos em uma revistinha feita com uma única folha A4, sem cola nem grampos. O app monta as páginas na ordem certa e entrega um PDF pronto para imprimir.
7. **`CD-07 // CAFE`** — *Café com Case (LAWD/UFS)*: Site da 13ª edição do Café com Case, evento da Universidade Federal de Sergipe.
8. **`CD-08 // SGD`** — *Projeto SGD (EBSERH/UFS/FAPESE)*: Sistema para organizar demandas, entregas e faturamento de projetos hospitalares e acadêmicos.
9. **`CD-09 // PORTAL`** — *Portal do Servidor (SEAD/ZDoc)*: O portal dos servidores públicos de Sergipe, com contracheque, requerimentos, benefícios e outros serviços.
10. **`CD-10 // MOBILE`** — *Servidor.SE (SEAD/ZDoc)*: O Portal do Servidor no celular, com carteira funcional digital, avisos e atalhos.
11. **`CD-11 // AGENDA`** — *AgendaFÁCIL (SEAD/ZDoc)*: Agendamento de atendimento nas unidades do CEAC, em Sergipe.
12. **`CD-12 // ADMIN`** — *AgendaADMIN (SEAD/ZDoc)*: Painel da equipe do CEAC para controlar vagas, guichês, unidades e os números do atendimento.

---

## 🛠️ 05. ESPECIFICAÇÕES TÉCNICAS // TECH STACK

* **Core:** React + TypeScript + Vite
* **3D:** Three.js + React Three Fiber + Drei
* **Motion & Câmera:** GSAP
* **Estilização:** Styled Components + React Icons
* **Rotas:** React Router
* **Integrações:** Link direto para a playlist no Spotify (sem APIs externas ou chaves)

---

## 🔒 06. LICENÇA & DIREITOS AUTORAIS

Este código e o projeto estão disponíveis apenas para visualização e avaliação de portfólio. **Todos os direitos são reservados a Pedro Paulo (2026).**

Sem autorização prévia e por escrito, **não é permitido**:

* Copiar, clonar, espelhar ou redistribuir o código, o layout, a direção de arte, as texturas ou os assets;
* Modificar ou criar versões derivadas e templates a partir do projeto;
* Publicar ou hospedar o projeto, no todo ou em parte, para uso pessoal ou comercial.

**Pull Requests, issues e contribuições externas não são aceitos.**

O texto completo está no arquivo [`LICENSE`](./LICENSE), na raiz do repositório.

---

<div align="center">

**Designed & Engineered by Pedro Paulo (Pepe) in Sergipe, Brazil**  
`Serial No. Y2K-PEPE-127GB • CE FC`

[![GitHub](https://img.shields.io/badge/GITHUB-pepepepu-14181f?style=flat-square&logo=github)](https://github.com/pepepepu)
[![LinkedIn](https://img.shields.io/badge/LINKEDIN-pp--oliveira-1362d6?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/pp-oliveira/)
[![E-mail](https://img.shields.io/badge/EMAIL-pedropaulo127oliveira%40gmail.com-ff0055?style=flat-square&logo=gmail)](mailto:pedropaulo127oliveira@gmail.com)

</div>
