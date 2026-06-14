# MzungumzoPay

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/juniorclesionguni-source/mzungumzopay)

**App em produção:** <https://juniorclesionguni-source.github.io/mzungumzopay/>

Carteira digital moçambicana — MVP construído como PWA em React (Vite + TypeScript).
Arquitetura **mock-first**: toda a "lógica de backend" vive num `WalletContext` persistido
em `localStorage`, pronta a ser substituída por uma API real e integrações de pagamento.

## Funcionalidades

- **Início / Dashboard** — cartão de saldo (MZN/USD/ZAR), contas associadas (M-Pesa, mKesh),
  ações rápidas e transações recentes.
- **Enviar Dinheiro** — fluxo de 3 passos (Contacto → Valor → Confirmar) que deduz do saldo
  e regista a transação.
- **Receber** — QR Code gerado no cliente (`qrcode.react`) com um link de pagamento mock.
- **Xitique Digital** — grupos de poupança rotativa, detalhe com membros e ordem de rotação,
  marcar contribuições como pagas e criar novos grupos.
- **Câmbio** — conversor entre MZN/USD/ZAR com taxas fixas (`src/data/mockData.ts`).
- **Histórico** — lista completa de transações com filtros (todas/enviadas/recebidas).
- **Perfil** — dados do utilizador, toggles das contas associadas, versão e repor dados demo.
- **PWA** — instalável, com manifest, service worker (`autoUpdate`) e página offline.

## Estrutura

```
src/
  data/mockData.ts        Seeds: utilizador, contactos, transações, xitique, taxas de câmbio
  context/WalletContext.tsx  Estado + ações (sendMoney, payXitiqueContribution, ...) + persistência
  context/ToastContext.tsx   Notificações de sucesso
  components/             BottomNav, ScreenHeader
  screens/               Home, Enviar, Receber, Xitique, XitiqueDetail, XitiqueCreate,
                         Cambio, Historico, Perfil
  utils/format.ts        Formatação de moeda/datas/iniciais
public/                  Ícones PWA (MP) + offline.html
scripts/generate-icons.mjs  Gera os ícones 192/512 sem dependências externas
```

## Correr localmente

```bash
npm install
npm run dev
```

Abra o endereço indicado (por defeito http://localhost:5173).

## Build de produção

```bash
npm run build
npm run preview
```

O `base: './'` no `vite.config.ts` garante caminhos relativos para alojamento estático.

## Deploy no Render (Static Site)

**Via mais rápida (um clique):** carregue no botão *Deploy to Render* no topo deste
README — abre o Render já apontado a este repositório e ao `render.yaml`. Faça login,
**Approve / Apply** e em ~2 min a app fica online.

Em alternativa, passo a passo:

1. O projeto já está no GitHub: <https://github.com/juniorclesionguni-source/mzungumzopay>.
2. No [Render](https://render.com), clique **New → Blueprint** e ligue o repositório.
   O Render deteta automaticamente o `render.yaml`.
   - Build: `npm install && npm run build`
   - Publish directory: `dist`
   - Regra de rewrite `/* → /index.html` (já incluída) para as rotas funcionarem.
3. Clique **Apply / Deploy**. No fim, a app fica disponível no URL `*.onrender.com`,
   instalável como PWA.

> Alternativa manual: **New → Static Site**, defina o Build Command e o Publish Directory
> acima e adicione a regra de rewrite em *Redirects/Rewrites*.

## Substituir os mocks por serviços reais

As ações estão centralizadas em `WalletContext`. Para integrar um backend real basta
trocar as implementações de `sendMoney`, `receiveMoney`, `payXitiqueContribution` e
`convertCurrency` por chamadas à API, mantendo a mesma interface consumida pelos ecrãs.
