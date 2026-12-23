# Sales Barbearia — Site

Site oficial do aplicativo **Sales Barbearia** (Android e iPhone). Ele apresenta o app e reúne as páginas que a **App Store** e a **Google Play** exigem: suporte, política de privacidade, termos de uso e exclusão de conta.

Feito em **React** com **Vite**, no mesmo visual do app: preto e branco, Instrument Serif e Geist.

---

## Páginas

| Página | Endereço | Uso nas lojas |
|---|---|---|
| Início | `/` | Apresentação do app |
| Suporte | `/suporte` | **Apple:** *Support URL* |
| Política de privacidade | `/privacidade` | **Apple e Google:** *Privacy Policy URL* (LGPD) |
| Termos de uso | `/termos` | Termos de uso do app |
| Excluir conta | `/excluir-conta` | **Google:** link para exclusão de conta |
| Página não encontrada | qualquer outro | Erro 404 |

---

## Tecnologias

- [React 19](https://react.dev)
- [Vite 6](https://vite.dev): servidor de desenvolvimento e build
- [React Router 7](https://reactrouter.com): uma rota para cada página
- CSS puro, sem bibliotecas de estilo. As animações usam CSS e `IntersectionObserver`.

---

## Como rodar

Pré-requisito: **Node.js 18 ou mais novo**.

```bash
# 1. instalar as dependências
npm install

# 2. rodar em modo de desenvolvimento
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

Para ver no celular, na mesma rede Wi-Fi:

```bash
npm run dev -- --host
```

e abra o endereço **Network** que aparecer no terminal.

### Outros comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão final na pasta `dist/` |
| `npm run preview` | Mostra a versão final localmente |

---

## Estrutura de pastas

```
sales-barbearia-site/
├── index.html              # página base, fontes e descrição
├── package.json
├── vite.config.js
├── vercel.json             # faz as rotas funcionarem na Vercel
├── public/
│   └── img/                # telas do app (16 arquivos .webp)
└── src/
    ├── main.jsx            # ponto de entrada
    ├── App.jsx             # rotas e transição entre páginas
    ├── config.js           # dados da barbearia (preencher)
    ├── components/
    │   ├── Header.jsx      # cabeçalho com menu (vira botão no celular)
    │   ├── Footer.jsx      # rodapé com links e contato
    │   ├── Phone.jsx       # moldura de celular
    │   ├── DemoPhone.jsx   # celular animado do topo
    │   ├── Marquee.jsx     # faixa com os nomes dos cortes
    │   ├── Reveal.jsx      # anima o conteúdo ao rolar a página
    │   ├── LegalPage.jsx   # layout de privacidade e termos
    │   └── Fill.jsx        # mostra um dado do config.js ou "a preencher"
    ├── pages/
    │   ├── Home.jsx
    │   ├── Suporte.jsx
    │   ├── Privacidade.jsx
    │   ├── Termos.jsx
    │   ├── ExcluirConta.jsx
    │   └── NaoEncontrada.jsx
    └── styles/
        ├── global.css      # cores, fontes, botões e animações
        ├── header.css
        ├── footer.css
        ├── phone.css       # celular, troca de telas e toque
        ├── home.css
        ├── legal.css
        ├── suporte.css
        └── excluir.css
```

---

## Dados da barbearia (`src/config.js`)

Todos os dados de contato e da empresa ficam num só lugar. Enquanto um campo estiver vazio, o site mostra **"a preencher"** destacado em amarelo.

```js
export const site = {
  nome: 'Sales Barbearia',
  razaoSocial: '',   // ex.: Sales Barbearia LTDA
  cnpj: '',          // ex.: 00.000.000/0001-00
  endereco: '',      // rua, número, bairro, cidade - UF
  email: '',         // e-mail de suporte e privacidade
  whatsapp: '',      // ex.: (61) 90000-0000
  horario: '',       // ex.: segunda a sábado, das 9h às 20h
  encarregado: '',   // nome do encarregado de dados (LGPD)
  prazoExclusao: '', // ex.: 30 dias
  atualizadoEm: '',  // data da última revisão dos textos
  appStore: '',      // link do app na App Store
  googlePlay: '',    // link do app na Google Play
};
```

- Quando `appStore` e `googlePlay` forem preenchidos, os botões "Em breve" viram **"Baixar na App Store / Google Play"**.
- O botão de pedido de exclusão pela web só funciona depois que o `email` for preenchido.

---

## Imagens

As telas em `public/img/` são exportadas do protótipo no Figma (390 × 844 em 2x, formato WebP):

| Arquivo | Onde aparece |
|---|---|
| `login`, `home_tall`, `tab_home`, `barb`, `serv`, `data`, `pag`, `rev`, `ok` | Celular animado do topo |
| `barb`, `serv`, `data`, `pag`, `ok` | Seção "Como funciona" |
| `home`, `ok`, `bHome`, `bAg`, `aPre`, `aAvi` | Abas Cliente / Barbeiro / Administrador |
| `aUsu`, `aBar` | Reserva (telas do administrador) |

Quando o app estiver pronto, troque essas imagens por capturas reais **mantendo os mesmos nomes**.

> Se alguma tela do celular animado aparecer preta, confira se os 16 arquivos estão em `public/img/`.

---

## Publicar

### Vercel (recomendado)

1. Envie esta pasta para um repositório no GitHub.
2. Na [Vercel](https://vercel.com), clique em **Add New › Project** e importe o repositório.
3. A Vercel reconhece o Vite sozinha (build `npm run build`, pasta `dist`). Clique em **Deploy**.

O arquivo `vercel.json` já faz os endereços `/privacidade`, `/suporte` e os outros funcionarem quando alguém abre o link direto.

### Outra hospedagem

Rode `npm run build` e publique a pasta `dist/`. A hospedagem precisa redirecionar todas as rotas para `index.html`, já que é um site de uma página só (SPA). Na Netlify, por exemplo, crie o arquivo `public/_redirects` com:

```
/*  /index.html  200
```

---

## Checklist para as lojas

- [ ] Preencher o `src/config.js` e publicar de novo, sem nada "a preencher" no site
- [ ] Revisar os textos de **privacidade** e **termos** com o dono da barbearia (e, se possível, com um advogado)
- [ ] Abrir os links numa janela anônima: precisam carregar **sem login** e sem erro 404
- [ ] **App Store Connect**
  - [ ] *Support URL* → `https://SEU-DOMINIO/suporte`
  - [ ] *Privacy Policy URL* → `https://SEU-DOMINIO/privacidade`
  - [ ] O app tem **excluir conta dentro do app** (Perfil › Conta › Excluir conta)
  - [ ] Conta de teste para a revisão da Apple
- [ ] **Google Play Console**
  - [ ] *Política de privacidade* → `https://SEU-DOMINIO/privacidade`
  - [ ] *Exclusão de conta* → `https://SEU-DOMINIO/excluir-conta`
  - [ ] E-mail de contato do desenvolvedor
  - [ ] Formulário *Segurança dos dados*, coerente com a política de privacidade

---

## Acessibilidade e desempenho

- Quem ativa **"reduzir movimento"** no celular ou no computador vê o site sem animações.
- As imagens fora da primeira tela carregam só quando chegam perto da tela (`loading="lazy"`).
- O menu, as abas e os botões funcionam pelo teclado e mostram foco visível.
