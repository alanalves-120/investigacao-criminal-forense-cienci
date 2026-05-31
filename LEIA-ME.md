# 🔍 INVESTIGAÇÃO CRIMINAL — Feira Científica 2025

## Como usar e personalizar o site

---

### ESTRUTURA DE ARQUIVOS

```
investigacao/
├── index.html      ← Página principal (não edite muito)
├── style.css       ← Todos os estilos visuais
├── script.js       ← Lógica e interatividade
├── data.js         ← ⭐ ARQUIVO PRINCIPAL PARA EDIÇÃO
└── assets/         ← Coloque as fotos aqui
    ├── alana-laura.jpg
    ├── gaby-bia.jpg
    ├── julia-rafa.jpg
    ├── keth-luan.jpg
    ├── sofia-emili.jpg
    └── nay-jhuli.jpg
```

---

### COMO ADICIONAR AS FOTOS DAS DUPLAS

1. Copie a foto da dupla para a pasta `assets/`
2. Renomeie conforme o padrão (ex: `alana-laura.jpg`)
3. O site carregará automaticamente

Se a foto não existir, aparece um ícone de pessoa como placeholder.

---

### COMO ADICIONAR OS TEXTOS COMPLETOS

Abra o arquivo `data.js` e localize o grupo desejado.

Dentro do campo `conteudo`, substitua o placeholder pelo texto completo entre tags HTML:

```javascript
conteudo: `
  <p>Primeiro parágrafo aqui...</p>
  <p>Segundo parágrafo...</p>
  <ul>
    <li>Item da lista</li>
    <li>Outro item</li>
  </ul>
`
```

---

### COMO ABRIR O SITE

1. Abra a pasta `investigacao/` no seu computador
2. Dê duplo clique em `index.html`
3. O site abre no navegador

Para melhor experiência, use Google Chrome ou Firefox.

---

### NAVEGAÇÃO

- **Página inicial**: Mural com fotos, documentos e fios vermelhos
- **Botão "INICIAR INVESTIGAÇÃO"**: Entra no mural dos grupos
- **Clicar em um grupo**: Abre o arquivo confidencial completo
- **Botão "VOLTAR"**: Retorna ao mural inicial
- **Tecla ESC**: Fecha o modal aberto

---

### PERSONALIZAÇÃO RÁPIDA

No arquivo `data.js`, cada grupo tem:
- `dupla`: Nome das pessoas
- `tema`: Tema do trabalho  
- `tipo`: Tipo do documento (aparece no header da ficha)
- `cor`: Cor de destaque da ficha (em hexadecimal)
- `foto`: Caminho para a foto
- `intro`: Frase curta de introdução
- `conteudo`: Texto HTML completo

---

*Site desenvolvido para Feira Científica — Investigação Criminal 2025*
