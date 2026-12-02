# Educação Sem Fronteiras

> Aprender deve ser para todos.

Site que reúne **cursos gratuitos**, **especializações** e **indicações de graduação** em diversas áreas, com foco em facilitar o acesso à educação e melhorar a empregabilidade de quem enfrenta dificuldades financeiras.

O site não hospeda cursos: ele organiza e indica links de instituições e plataformas parceiras, com busca e filtros para ajudar o usuário a encontrar o que procura.

---

## Funcionalidades

- **Busca por texto**, que ignora acentos e maiúsculas (buscar "ingles" encontra "Inglês").
- **Filtro por área:** Programação, Design, Negócios, Engenharia, Idiomas, Desenvolvimento Pessoal e Diversas áreas.
- **Abas por tipo de curso:** Todos, Gratuitos, Especializações e Graduações.
- **Áreas profissionais clicáveis:** ao clicar em uma área, os cursos são filtrados automaticamente.
- **Navegação entre páginas** (Início, Sobre, Suporte e Equipe) sem recarregar, com suporte ao botão voltar do navegador e a endereços como `#sobre`.
- **FAQ** na página de Suporte.
- **Mensagem de "nenhum resultado"** quando a busca não encontra cursos.
- **Layout responsivo** para computador, tablet e celular.
- **Acessibilidade:** navegação por teclado, foco visível, atributos ARIA e redução de animações para quem prefere.

---

## Tecnologias

- HTML5
- CSS3 (variáveis CSS, Flexbox e Grid)
- JavaScript puro (*vanilla*), sem frameworks ou bibliotecas
- Fonte [Poppins](https://fonts.google.com/specimen/Poppins) (Google Fonts)

---

## Estrutura do projeto

```
projeto/
├── index.html          # Estrutura das páginas e cards de especializações/graduações
├── css/
│   └── style.css       # Estilos (tema universitário: marinho e dourado)
├── js/
│   └── script.js       # Busca, filtros, abas e navegação
└── imagens/
    └── banner.jpg      # (opcional) imagem de fundo do banner principal
```

---

## Como executar

Não é preciso instalar nada.

1. Baixe ou clone o projeto.
2. Abra o arquivo `index.html` no navegador.

Se preferir, use uma extensão como **Live Server** (VS Code) para recarregar a página automaticamente ao editar os arquivos.

---

## Como adicionar ou editar cursos

Os cursos ficam em dois lugares, de acordo com o tipo.

### Cursos gratuitos (`js/script.js`)

Adicione um objeto ao array `courses`:

```js
{
  title: "Nome do curso",
  category: "programacao",          // chave de uma categoria (veja abaixo)
  local: "Online",                  // opcional: "Presencial · Cidade", "Online"...
  link: "https://site-do-curso.com"
}
```

Categorias disponíveis: `programacao`, `design`, `negocios`, `engenharia`, `idiomas`, `pessoal`, `geral`.

### Especializações e graduações (`index.html`)

São cards escritos direto no HTML. Copie um card existente dentro da seção correspondente (`#secEspecializacoes` ou `#secGraduacoes`) e altere o conteúdo. O atributo `data-cat` define a categoria usada nos filtros:

```html
<div class="card curso-card" data-cat="programacao">
  <h3>Nome do curso</h3>
  <p><span class="tag">Programação</span> <span class="tag tag-local">Online</span></p>
  <p class="preco">Consulte os valores</p>
  <a href="https://link-do-curso.com" target="_blank" rel="noopener noreferrer">Ver cursos</a>
</div>
```

---

## Personalização visual

As cores e fontes principais ficam no início do `css/style.css`, no bloco `:root`. Para mudar a identidade visual, basta alterar essas variáveis:

```css
:root {
  --marinho:  #0f2742;   /* cor principal */
  --dourado:  #b8892b;   /* cor de destaque */
  --fundo:    #f4f6f9;   /* fundo da página */
  ...
}
```

---

## Pontos de atenção

- Os links dos cursos são de terceiros e podem mudar ou sair do ar. Vale revisá-los periodicamente.
- A gratuidade dos cursos pode depender de edital, bolsa ou turma disponível, e as especializações são pagas. O site orienta o usuário a confirmar as condições com cada instituição.
- Os cards de graduação ainda têm o texto provisório "Nome da instituição", que deve ser substituído pelo nome real.

---

## Equipe

| Integrante | Função |
|---|---|
| Lukas Tavares Zandoná | Design UX/UI |
| Pedro Henrique Junquilho Soares | Analista de Requisitos / Especialista em Educação |
| Thiago Marinho Vieira | Desenvolvedor Web |
| Leonardo Costa de Oliveira | Programador |
| Gustavo Viegas do Prado | Especialista em Conteúdo / Curadoria de Cursos |
| Matheus Eduardo Moura Caetano | Especialista em Marketing e Comunicação |
| Camilla Vitória de Souza Bezerra | Suporte Técnico / Atendimento ao Usuário |
| Thais Murdiga Marciano | Coordenadora |

---

## Contato

- Instagram: [@educacao_sem.fronteiras](https://www.instagram.com/educacao_sem.fronteiras)
- E-mail: contato.educacaosemfronteiras@outlook.com

---

*Projeto acadêmico desenvolvido com o objetivo de promover acesso à educação gratuita e oportunidades para todos.*
