# 📋 Transcription Extractor

> Chrome Extension para extrair transcrições limpas diretamente de páginas do tldv.io

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Chrome Web Store](https://img.shields.io/badge/Chrome-Extension-blue)](https://github.com/yourusername/transcription-extension)

Uma extensão do Google Chrome que permite copiar transcrições de reuniões do [tldv.io](https://tldv.io) em formato Markdown limpo com apenas um clique.

![Demo](https://via.placeholder.com/800x400?text=Screenshot+Here)

## ✨ Funcionalidades

- 🎯 **Extração automática** - Detecta transcrições do tldv.io automaticamente
- 📋 **Copia em Markdown** - Formato limpo e estruturado
- 🎨 **Interface integrada** - Botão nativo na toolbar do tldv.io
- 🌙 **Dark mode** - Suporte completo para modo escuro
- 📱 **Responsivo** - Funciona em desktop e mobile
- 🚀 **Zero configuração** - Instale e use imediatamente

## 🚀 Instalação

### Método 1: Chrome Web Store (Em breve)

_A extensão estará disponível na Chrome Web Store em breve._

### Método 2: Instalação manual

1. **Clone o repositório**
   ```bash
   git clone https://github.com/yourusername/transcription-extension.git
   cd transcription-extension
   ```

2. **Gere os ícones**
   - Abra `create-icons.html` no navegador
   - Clique com botão direito em cada canvas e salve:
     - `icon16.png`
     - `icon48.png`
     - `icon128.png`

3. **Instale no Chrome**
   - Abra `chrome://extensions/`
   - Ative o **Modo do desenvolvedor**
   - Clique em **Carregar sem compactação**
   - Selecione a pasta do repositório
   - ✅ Pronto!

## Como usar

1. Acesse uma página de reunião no [tldv.io](https://tldv.io)
2. Aguarde a transcrição carregar
3. Um botão **"Copiar Transcrição"** aparecerá automaticamente acima da transcrição
4. Clique no botão para copiar toda a transcrição formatada em Markdown
5. Cole onde desejar (Notion, Google Docs, arquivo .md, etc.)

## Formato da saída

A transcrição é extraída no seguinte formato:

```markdown
# Transcrição

**Nome do Palestrante**: Texto da fala completa aqui...

**Outro Palestrante**: Outra fala aqui...

**Nome do Palestrante**: Continuação da conversa...
```

## Estrutura da extensão

```
transcription-extension/
├── manifest.json       # Configuração da extensão
├── content.js          # Script principal de extração
├── styles.css          # Estilos do botão e notificações
├── icon16.png          # Ícone 16x16px
├── icon48.png          # Ícone 48x48px
├── icon128.png         # Ícone 128x128px
├── create-icons.html   # Gerador de ícones
└── README.md           # Este arquivo
```

## Tecnologias

- **Manifest V3** - Última versão do sistema de extensões do Chrome
- **Vanilla JavaScript** - Sem dependências externas
- **CSS Moderno** - Gradientes, animações e modo escuro
- **Clipboard API** - Cópia nativa para área de transferência

## Compatibilidade

- ✅ Google Chrome (versão 88+)
- ✅ Microsoft Edge (versão 88+)
- ✅ Brave Browser
- ✅ Outros navegadores baseados em Chromium

## Solução de problemas

### O botão não aparece
- Verifique se você está em uma página do tldv.io com uma transcrição
- Recarregue a página (F5)
- Verifique se a extensão está ativa em `chrome://extensions/`

### Erro ao copiar
- Verifique as permissões da extensão
- Tente copiar manualmente (Ctrl+C) após a extração

### Transcrição vazia
- Aguarde o carregamento completo da página
- Verifique se há conteúdo na transcrição original

## Desenvolvimento

Para modificar a extensão:

1. Edite os arquivos na pasta `transcription-extension`
2. Vá em `chrome://extensions/`
3. Clique no botão **Recarregar** (ícone de atualização) na extensão
4. Recarregue a página do tldv.io

## 🔒 Privacidade

Esta extensão respeita completamente sua privacidade:

- ✅ **Zero coleta de dados** - Nenhuma informação é coletada
- ✅ **Sem servidores externos** - Todo processamento é local
- ✅ **Sem tracking** - Não rastreamos seu uso
- ✅ **Sem armazenamento** - Não salvamos histórico de transcrições
- ✅ **Open source** - Código aberto para auditoria

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se livre para:

1. Fazer fork do projeto
2. Criar uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abrir um Pull Request

## 📝 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🙏 Agradecimentos

- [tldv.io](https://tldv.io) - Plataforma de transcrição de reuniões
- Comunidade open source

## 📧 Contato

Julio Leite - [@yourusername](https://github.com/yourusername)

Link do Projeto: [https://github.com/yourusername/transcription-extension](https://github.com/yourusername/transcription-extension)
