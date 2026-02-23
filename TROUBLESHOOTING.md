# Troubleshooting Guide

## O botão não está aparecendo

### Passo 1: Verificar se a extensão está carregada

1. Abra o Console do Chrome (F12 → aba Console)
2. Procure pela mensagem: `[Transcription Extractor] Extension loaded`
3. **Se não aparecer**: A extensão não foi carregada corretamente
   - Verifique se está em `chrome://extensions/`
   - Verifique se a extensão está **ativada**
   - Clique no botão **Recarregar** (ícone de refresh) na extensão
   - Recarregue a página do tldv.io (F5)

### Passo 2: Verificar se o container foi encontrado

No console, você deve ver uma destas mensagens:

✅ **Sucesso**: `[Transcription Extractor] Container already exists, creating button immediately`

ou

⏳ **Aguardando**: `[Transcription Extractor] Container not found yet, waiting for it to appear`

**Se aparecer "Container not found"**:
- Aguarde a transcrição carregar completamente na página
- A página pode ter mudado a estrutura HTML
- Vá para o Passo 3 para investigar

### Passo 3: Inspecionar a estrutura da página

1. Abra o DevTools (F12)
2. Vá para a aba **Elements** (ou Elementos)
3. Pressione Ctrl+F para buscar no HTML
4. Procure por: `transcript-container`

**Cenário A: Elemento encontrado**
- Se o ID existe, a extensão deveria funcionar
- Verifique se há erros no console
- Tente recarregar a extensão

**Cenário B: Elemento NÃO encontrado**
- O tldv.io mudou a estrutura HTML
- Precisamos atualizar a extensão
- Vá para "Como corrigir IDs diferentes"

### Passo 4: Verificar se o botão foi criado

No console, procure por:
- `[Transcription Extractor] Creating button...`
- `[Transcription Extractor] Button created successfully and inserted into page`

**Se aparecer "Button created"** mas não vê o botão:
- Pode ser um problema de CSS (o botão existe mas está invisível)
- Verifique se o arquivo `styles.css` foi carregado
- Tente adicionar `!important` nos estilos

### Passo 5: Verificar permissões

A extensão precisa da permissão `clipboardWrite`. Verifique em:
1. `chrome://extensions/`
2. Clique em **Detalhes** na extensão
3. Role até **Permissões**
4. Deve ter: "Modificar dados nos sites que você visita"

---

## Como corrigir IDs diferentes

Se o tldv.io mudou o ID do container, siga estes passos:

### 1. Encontrar o novo ID/classe

1. Abra a página do tldv.io com a transcrição
2. Abra o DevTools (F12) → aba Elements
3. Use a ferramenta de seleção (ícone de cursor no canto superior esquerdo)
4. Clique na área da transcrição
5. Anote o ID ou classes do elemento container

### 2. Atualizar o código

Edite o arquivo `content.js`:

**Localização**: Linhas 10, 118, 202, 215

**Antes**:
```javascript
const container = document.getElementById('transcript-container');
```

**Depois** (exemplo com novo ID):
```javascript
const container = document.getElementById('novo-id-aqui');
```

**Ou usando classe** (se não houver ID):
```javascript
const container = document.querySelector('.classe-do-container');
```

### 3. Recarregar a extensão

1. Vá em `chrome://extensions/`
2. Clique no botão **Recarregar** na extensão
3. Recarregue a página do tldv.io (F5)

---

## Verificar estrutura da transcrição

Se o botão aparece mas a extração não funciona:

### 1. Inspecionar o HTML da transcrição

Abra o console e execute:

```javascript
// Encontrar o container
const container = document.getElementById('transcript-container');
console.log('Container:', container);

// Encontrar o wrapper
const wrapper = container.querySelector('.flex.flex-1.flex-col.gap-2');
console.log('Wrapper:', wrapper);

// Encontrar parágrafos
const paragraphs = wrapper.querySelectorAll('p[data-index]');
console.log('Paragraphs count:', paragraphs.length);

// Verificar estrutura do primeiro parágrafo
if (paragraphs.length > 0) {
  const firstP = paragraphs[0];
  console.log('First paragraph:', firstP);
  console.log('Speaker element:', firstP.querySelector('span[data-speaker="true"]'));
  console.log('Text spans:', firstP.querySelectorAll('span[data-speaker="false"]'));
}
```

### 2. Atualizar seletores se necessário

Se a estrutura mudou, edite `content.js` nas linhas:
- Linha 18: `.flex.flex-1.flex-col.gap-2` (wrapper)
- Linha 26: `p[data-index]` (parágrafos)
- Linha 37: `span[data-speaker="true"]` (nome do palestrante)
- Linha 40: `.text-base-800` (classe do nome)
- Linha 46: `span[data-speaker="false"]` (texto da fala)

---

## Problemas comuns

### Erro: "Failed to copy"

**Causa**: Problema com permissões do clipboard

**Solução**:
1. Verifique se a permissão `clipboardWrite` está no manifest.json
2. Alguns sites bloqueiam acesso ao clipboard por segurança
3. Tente usar HTTPS (não HTTP)

### Extensão não aparece em chrome://extensions/

**Causa**: Extensão não foi instalada

**Solução**:
1. Certifique-se que os ícones foram gerados (icon16.png, icon48.png, icon128.png)
2. Verifique se todos os arquivos estão na pasta
3. Tente instalar novamente:
   - Modo desenvolvedor ON
   - "Carregar sem compactação"
   - Selecione a pasta `transcription-extension`

### Botão aparece mas nada acontece ao clicar

**Causa**: Erro no JavaScript

**Solução**:
1. Abra o console (F12)
2. Clique no botão
3. Veja se há erros em vermelho
4. Copie o erro e analise

---

## Logs de Debug

Mensagens que você deve ver no console (em ordem):

```
✅ [Transcription Extractor] Extension loaded
✅ [Transcription Extractor] Container already exists, creating button immediately
✅ [Transcription Extractor] createExtractionButton called
✅ [Transcription Extractor] Creating button...
✅ [Transcription Extractor] Button created successfully and inserted into page
```

Se alguma mensagem não aparecer, o problema está naquela etapa específica.

---

## Suporte adicional

Se nada funcionar:

1. Tire um screenshot do console com os logs
2. Tire um screenshot do HTML da transcrição (DevTools → Elements)
3. Compartilhe as informações para análise
