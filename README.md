# Projeto META Mouse Ocular

Site oficial estático do Projeto META Mouse Ocular, criado para apresentar o projeto, centralizar o download do software e orientar instalação, uso, FAQ, equipe e futuras atualizações.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie todos os arquivos deste projeto para o repositório.
3. No GitHub, abra **Settings**.
4. Entre em **Pages**.
5. Em **Build and deployment**, escolha **Deploy from a branch**.
6. Selecione a branch `main` e a pasta `/root`.
7. Clique em **Save**.
8. Aguarde alguns minutos até o GitHub mostrar o link público.

Depois que o link oficial existir, atualize `project.siteUrl`, `canonical`, Open Graph e `sitemap.xml` com o endereço real.

## Onde alterar as informações do site

Quase todo o conteúdo editável fica em:

`data/site-data.json`

Esse é o arquivo principal para editar nome, descrição, versão, equipe, downloads, perguntas frequentes, tecnologias, referências, contatos e links.

## Como alterar o nome do projeto

Abra `data/site-data.json` e edite:

```json
"project": {
  "name": "Novo nome completo",
  "shortName": "Nome curto"
}
```

## Como alterar descrições

No mesmo arquivo, edite:

```json
"project": {
  "description": "Nova descrição"
}
```

Também é possível ajustar os textos da seção inicial em `hero`, os cartões de `about` e as demais listas.

## Como adicionar integrante

Em `team`, adicione um novo bloco:

```json
{
  "name": "Nome da pessoa",
  "role": "Função no projeto",
  "description": "Breve descrição da participação.",
  "photo": ""
}
```

## Como adicionar FAQ

Em `faq`, adicione:

```json
{
  "question": "Pergunta frequente?",
  "answer": "Resposta simples e direta."
}
```

## Como adicionar tecnologia

Em `technologies`, adicione:

```json
{
  "name": "Nome da tecnologia",
  "description": "Como ela é usada no projeto."
}
```

## Como alterar cores

Abra `assets/css/style.css` e edite as variáveis no começo do arquivo:

```css
:root {
  --primary: #2563eb;
  --secondary: #0f172a;
}
```

As cores do modo escuro ficam no bloco:

```css
[data-theme="dark"] {
  --bg: #0b1120;
}
```

## Como alterar imagens

As imagens públicas devem ficar em `assets/images`.

Para trocar a imagem de capa usada em compartilhamentos, substitua:

`assets/images/og-cover.svg`

Para fotos de integrantes, coloque as imagens em `assets/images` e preencha o campo `photo` no JSON. O layout já está preparado para essa evolução.

## Como adicionar vídeo do YouTube

Pegue o link de incorporação do YouTube, parecido com:

```text
https://www.youtube.com/embed/ID_DO_VIDEO
```

Depois coloque em:

```json
"project": {
  "demoUrl": "https://www.youtube.com/embed/ID_DO_VIDEO"
}
```

Para tutorial de instalação, use:

```json
"project": {
  "tutorialVideoUrl": "https://www.youtube.com/embed/ID_DO_VIDEO"
}
```

## Como liberar download do executável

No `data/site-data.json`, localize `downloads` e preencha `download_url`:

```json
{
  "name": "Mouse Ocular para Windows",
  "version": "1.0.0",
  "status": "Disponível",
  "date": "2026-07-24",
  "size": "85 MB",
  "compatibility": "Windows 10 ou superior",
  "download_url": "downloads/mouse-ocular-1.0.0.exe"
}
```

Se o arquivo estiver dentro do próprio site, crie uma pasta `downloads` e coloque o `.exe` nela. Se estiver no GitHub Releases, use o link completo do release.

## Como criar novas versões

Adicione um novo item em `downloads` ou atualize o existente. Use sempre:

- `version` para o número da versão.
- `status` para informar se está disponível.
- `date` para a data de publicação.
- `releaseNotes` para listar mudanças.
- `download_url` para ativar o botão.

## Como adicionar prints do software

Coloque as imagens em `assets/images` e substitua os placeholders da seção de demonstração ou instalação. Uma forma simples é evoluir o JSON com campos de imagem e atualizar o componente correspondente em `assets/js/main.js`.

## Estrutura de pastas

```text
/
├─ index.html
├─ assets/
│  ├─ css/style.css
│  ├─ js/main.js
│  ├─ js/components/
│  ├─ images/
│  └─ icons/
├─ data/site-data.json
├─ docs/
├─ README.md
├─ sitemap.xml
└─ robots.txt
```

## Como testar localmente

Como o site carrega um arquivo JSON, é melhor abrir com um servidor local simples. Se tiver Python instalado, execute na pasta do projeto:

```bash
python -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000
```

## Observações importantes

- O site não usa backend.
- O formulário de contato é apenas visual.
- O download fica desativado enquanto `download_url` estiver vazio.
- O modo escuro é automático e também pode ser alternado manualmente.
- O conteúdo principal deve ser mantido em `data/site-data.json`.
