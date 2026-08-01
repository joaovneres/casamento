# Planejamento — Site de Casamento

Site pessoal de casamento com confirmação de presença (RSVP), lista de presentes
em cotas (PIX direto), mural de recados e informações do evento.

## Dados do evento (dos convites)

- **Casal:** Geovana & João
- **Data:** 18 de dezembro de 2026 (sexta-feira), 17h00
- **Versículo:** "Agora, pois, permanecem a fé, a esperança e o amor, estes três,
  mas o maior destes é o amor." — 1 Coríntios 13:13
- **Pais:** Marli Pereira Paz Landim & Paulo Cesar Paz Landim | Viviana Neres
  Cardoso & Adauto Nogueira de Sousa
- **Local cerimônia / recepção:** A DEFINIR (mock por enquanto)

## Identidade visual (Paleta 1 — Canva)

- Lavanda `#C8A2C8` (assinatura) · Verde Sálvia `#A8B99F` · Champanhe `#F7E7CE`
  · Off-white `#FAF6F0` · Branco Pérola `#F5F0E8`
- Estilo: romântico floral — glicínias (wisteria) lavanda + eucalipto; monograma
  G&J com alianças em arco floral
- Tipografia: script caligráfico (nomes) + serifada elegante caixa-alta (textos)
- Assets em `src/assets/identidade/` (convites, paletas, manual dos padrinhos)

## Stack

| Camada | Ferramenta | Observação |
|---|---|---|
| Framework | Next.js (App Router) | Roda nativo na Vercel |
| Hospedagem | Vercel (free) | Deploy automático via GitHub |
| Banco de dados | Supabase (free) | Postgres + Auth (para o admin) |
| Estilo | Tailwind CSS | Rápido e responsivo |
| Pagamento | PIX direto (sua chave) | Sem taxa; conferência manual no extrato |
| Domínio (opcional) | Registro.br | ~R$40/ano, ex: joaoemaria.com.br |

## Decisão-chave: PIX direto vs. plataforma

- Plataformas (casar.com, iCasei) cobram ~3,89% por presente porque processam o
  pagamento e confirmam automaticamente.
- Aqui usamos **PIX direto para a sua chave** → zero taxa, mas o site **não
  confirma o pagamento sozinho**.
- Fluxo adotado: o convidado escolhe a cota, vê o QR Code/chave PIX, paga no app
  do banco dele, e registra no site "presenteei com X (R$ Y)". Você concilia
  depois olhando o extrato + os registros no painel.

## Lista de presentes (o "brincar" com o convidado)

Cada presente é um card com:
- Título + descrição (ex.: "Jantar romântico na lua de mel")
- Imagem
- **Valor sugerido** (ex.: R$ 150)
- Botão "Presentear" → abre modal com:
  - QR Code PIX + chave (copia e cola)
  - Campo de valor **editável**, pré-preenchido com o sugerido, mas o convidado
    pode alterar para qualquer valor (a "brincadeira")
  - Campo de nome + mensagem opcional
  - Botão "Já fiz o PIX" → grava o registro no Supabase

## Modelo de dados (Supabase)

**confirmacoes** (RSVP)
- id, nome, vai_comparecer (bool), qtd_acompanhantes, mensagem, criado_em

**recados** (mural)
- id, nome, mensagem, aprovado (bool), criado_em

**presentes** (catálogo — cadastrado por você)
- id, titulo, descricao, imagem_url, valor_sugerido, ativo

**presentes_recebidos** (registros dos convidados)
- id, presente_id (fk), nome_convidado, valor, mensagem, conferido (bool), criado_em

## Tela de admin (protegida)

Página `/admin` com login (Supabase Auth — e-mail/senha só seu) para:
- Ver quem confirmou presença (e total de convidados)
- Ver presentes registrados e marcar como "conferido" após bater com o extrato
- Aprovar/ocultar recados do mural
- (Opcional) Cadastrar/editar os presentes por aqui

## Planejamento de tarefas

### Fase 0 — Preparação ✅
- [x] Criar contas: GitHub, Vercel, Supabase (tokens validados)
- [ ] Definir nomes, data, local, textos, dress code (usando MOCK por enquanto)
- [x] Ter a chave PIX (salva em secrets/tokens.env)
- [ ] Definir a lista de presentes (usando MOCK por enquanto)

### Fase 1 — Base do projeto ✅
- [x] Criar projeto Next.js 16 + Tailwind v4 (App Router, TS)
- [x] Tema de cores (Paleta 1) + fontes (Great Vibes / Cormorant / Cinzel)
- [x] Deploy na Vercel via CLI → https://casamento-geovana-joao.vercel.app
- [x] Validar rodando localmente (npm run dev, build ok)

### Fase 2 — Banco de dados
- [x] Criar projeto no Supabase (ref: epezrinjcqszktwgeqwz, região sa-east-1)
- [x] Guardar URL + anon key + service role em secrets/tokens.env
- [x] Criar as 4 tabelas acima
- [x] Configurar RLS (leitura pública onde faz sentido; escrita controlada)
- [x] Seed de 8 presentes mock
- [x] Configurar as variáveis de ambiente na Vercel (5 NEXT_PUBLIC em Production)

### Fase 3 — Conteúdo estático ✅
- [x] Seção Capa (nomes, data, contagem regressiva, monograma)
- [x] Seção Informações (cerimônia + recepção com mapas, dress code)
- [x] Layout responsivo (foco no celular)

### Fase 4 — Funcionalidades ✅
- [x] Formulário de RSVP → grava em `confirmacoes`
- [x] Lista de presentes (cards + modal PIX com valor editável) → `presentes_recebidos`
- [x] Mural de recados (enviar + listar aprovados) → `recados`

### Fase 5 — Admin ✅ (falta criar o usuário de login)
- [x] Login com Supabase Auth (tela /admin)
- [x] Painel de confirmações (com total de convidados)
- [x] Painel de presentes recebidos (marcar conferido)
- [x] Moderação de recados (aprovar/ocultar)
- [ ] Criar o usuário admin (e-mail/senha) — PENDENTE

### Fase 6 — Acabamento
- [x] Identidade visual aplicada (Paleta 1 + fontes) e validada
- [x] Deploy em produção (Vercel) — https://casamento-geovana-joao.vercel.app
- [x] Responsividade validada (celular 390px + desktop 1440px)
- [ ] (Opcional) Domínio próprio
- [ ] Trocar presentes mock pela lista real
- [ ] Divulgar o link aos convidados

## Caminho mais curto (MVP em ~1 dia de trabalho)

Se quiser o mínimo primeiro e deixar o resto pra depois:
1. Fase 1 (projeto + deploy)
2. Fase 3 (conteúdo estático — já dá um site bonito com as infos)
3. RSVP da Fase 4 (o mais importante: saber quem vai)
4. Lista de presentes com PIX
5. Admin e mural podem vir na sequência

## Fora do escopo do MVP (versões futuras)

### PIX automático (confirmação de pagamento sem conferência manual)

No MVP, o convidado clica "Já fiz o PIX" e você concilia no extrato pelo admin
(custo zero). Numa versão futura, dá pra confirmar o pagamento automaticamente.

**Como funciona:** o site gera uma cobrança PIX dinâmica (QR Code com `txid`
único por presente); quando o convidado paga, o PSP dispara um **webhook** para
uma API route no Next.js, que marca o presente como confirmado sozinho.

> Atenção ao termo: "Pix Automático" (recorrência/assinatura) é OUTRA coisa. O
> que serve aqui é "Pix Cobrança" (QR dinâmico avulso).

**Opções de PSP:**
- **Mercado Pago** — ~0,99% por PIX, abre com CPF (sem CNPJ), autenticação por
  token. Mais simples de integrar → recomendado para esta evolução.
- **Efí (ex-Gerencianet)** — taxa transacional em centavos com cota grátis
  mensal, mais barata, mas exige certificado mTLS (configuração mais trabalhosa).

**Custo real:** o valor em dinheiro é baixo (centavos ou ~1%); o custo maior é a
complexidade — backend com endpoint de webhook seguro (validação de assinatura),
que só compensa se a conferência manual virar incômodo.

**Tarefas (quando/se for feito):**
- [ ] Criar conta no PSP e obter credenciais
- [ ] Gerar cobrança PIX dinâmica por presente (txid)
- [ ] Criar API route de webhook na Vercel + validar assinatura
- [ ] Atualizar `presentes_recebidos.conferido` automaticamente no webhook

### Outras ideias para depois
- Galeria de fotos do casal / álbum pós-evento
- Contagem regressiva animada
- Envio de e-mail/WhatsApp de confirmação ao convidado
- Exportar lista de confirmados para planilha

## Referências
- Casar.com — https://www.casar.com/
- iCasei (taxas PIX) — https://suporte.icasei.com.br/
- Eternize (tarifas) — https://www.eternizecasamentos.site/tarifas
- Pix do Casal — https://www.pixdocasal.app/
