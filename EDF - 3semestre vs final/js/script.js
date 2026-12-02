const categorias = {
  programacao: "Programação",
  design: "Design",
  negocios: "Negócios",
  engenharia: "Engenharia",
  idiomas: "Idiomas",
  pessoal: "Desenvolvimento Pessoal",
  geral: "Diversas áreas"
};

// Cursos GRATUITOS (os cursos pagos e as graduações ficam direto no index.html)
const courses = [
  { title: "Introdução em Engenharia Robótica", category: "engenharia", link: "https://www.wreducacional.com.br/curso-de-introducao-em-robotica" },
  { title: "INTRODUÇÃO À ENGENHARIA ELÉTRICA", category: "engenharia", link: "https://www.wreducacional.com.br/curso-de-introdu-o-a-engenharia-el-trica" },
  { title: "Introdução á Engenharia de Produção", category: "engenharia", link: "https://www.wreducacional.com.br/curso-de-introdu-o-a-engenharia-de-produ-o" },
  { title: "Negociação e Formação do Contrato", category: "negocios", link: "https://cursosgratuitos.fgv.br/curso/negociacao-e-formacao-do-contrato" },
  { title: "HTML e CSS Básico", category: "programacao", link: "https://www.cursoemvideo.com" },
  { title: "JavaScript para Iniciantes", category: "programacao", link: "https://www.freecodecamp.org" },
  { title: "Design gráfico na prática: crie, comunique e conquiste", category: "design", link: "https://orango.senac.br/inicio/cursos/design-grafico-na-pratica-crie-comunique-e-conquiste/" },
  { title: "Inglês para Aprenda inglês on-line e DE GRAÇA com um tutor em TEMPO REAL", category: "idiomas", link: "https://www.theteflacademy.com/learn-english-online-brazil/?gad_source=1&gad_campaignid=22633713500&gbraid=0AAAAADKBAFDyG_3tnp_lhLuDJJlQs9hBw&gclid=CjwKCAiAoL_YBhAnEiwADSU8EsmXlpHvi5kwY1QFpXEW6X0aDMDJg7jbDKsngBq9Mgullq0ecn8F_RoCTf8QAvD_BwEhttps://www.duolingo.com" },
  { title: "Curso de Espanhol para Contextos Acadêmicos", category: "idiomas", link: "https://brasilead.com/courses/curso-de-espanhol-para-contextos-academicos/?utm_source=google&utm_medium=cpc&utm_campaign=PMax-Site&gad_source=1&gad_campaignid=23332234752&gbraid=0AAAAABUKXSb-DFSqkAXKiRsP1FNtOLjSD&gclid=CjwKCAiAoL_YBhAnEiwADSU8Ei3jGNp39eqB56s6okG6aYnzloyDpq4cX9tIHax2Mto5qWgfp2P7ZxoC0RMQAvD_BwE" },
  { title: "Escola de Ouro Andreense / Casa do Trabalhador", category: "geral", local: "Presencial · Santo André", link: "https://portais.santoandre.sp.gov.br/casadotrabalhador/cursos-profissionalizantes/" },
  { title: "Casa do Trabalhador", category: "geral", local: "Presencial · Santo André", link: "https://portais.santoandre.sp.gov.br/casadotrabalhador/" },
  { title: "Prefeitura de São Bernardo – cursos e qualificação", category: "geral", local: "Presencial · São Bernardo do Campo", link: "https://www.saobernardo.sp.gov.br/" },
  { title: "Fundo Social de São Caetano do Sul", category: "geral", local: "Presencial · São Caetano do Sul", link: "https://fundosocial.saocaetanodosul.sp.gov.br/" },
  { title: "Fundação Florestan Fernandes", category: "geral", local: "Presencial · Diadema", link: "https://florestan.org.br/" },
  { title: "Como Conseguir um Novo Emprego", category: "geral", local: "Online", link: "https://www.ev.org.br/cursos/Como-Conseguir-um-Novo-Emprego?shem=aimgspe,i3ppal,https://www.ev.org.br/" },
  { title: "Empreendedorismo", category: "negocios", local: "Online", link: "https://onlinecursosgratuitos.com.br/curso/administracao/empreendedorismo" },
  { title: "Escola Virtual do Governo – ENAP", category: "geral", local: "Online", link: "https://www.escolavirtual.gov.br/" },
  { title: "Aprenda Mais – MEC", category: "geral", local: "Online", link: "https://aprendamais.mec.gov.br/" },
  { title: "IFRS – Cursos on-line", category: "geral", local: "Online", link: "https://moodle.ifrs.edu.br/" },
  { title: "Escola do Trabalhador 4.0", category: "geral", local: "Online", link: "https://ead.escoladotrabalhador40.com.br/" },
  { title: "Qualifica SP", category: "geral", local: "Online", link: "https://www.qualificasp.sp.gov.br/" },
  { title: "SENAI SP – cursos gratuitos", category: "geral", local: "Filtro de gratuitos", link: "https://www.sp.senai.br/cursos/0/0?gratuito=1" },
  { title: "SENAC SP – Programa de Gratuidade", category: "geral", local: "Programa de gratuidade", link: "https://www.sp.senac.br/programa-senac-de-gratuidade" },
  { title: "SEST SENAT – cursos", category: "geral", link: "https://www.sestsenat.org.br/" }
];

const PAGINAS = ["inicio", "sobre", "suporte", "equipe"];

// Tipo de curso selecionado nas abas: todos | gratuitos | especializacoes | graduacoes
let tipoAtual = "todos";

// Remove acentos e deixa em minúsculas (busca "ingles" encontra "Inglês")
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function displayCourses(list) {
  const container = document.getElementById("courseList");
  container.innerHTML = "";

  list.forEach(course => {
    const card = document.createElement("div");
    card.className = "card";

    const h3 = document.createElement("h3");
    h3.textContent = course.title;

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = categorias[course.category] || course.category;

    const p = document.createElement("p");
    p.appendChild(tag);

    if (course.local) {
      const local = document.createElement("span");
      local.className = "tag tag-local";
      local.textContent = course.local;
      p.append(" ", local);
    }

    const a = document.createElement("a");
    a.href = course.link;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = "Acessar curso";

    card.append(h3, p, a);
    container.appendChild(card);
  });
}

// Aplica busca + área + tipo em TODAS as seções
function filterCourses() {
  const search = normalizar(document.getElementById("search").value.trim());
  const category = document.getElementById("category").value;

  const combina = (texto, cat) =>
    normalizar(texto).includes(search) && (category === "" || cat === category);

  let total = 0;

  // 1) Gratuitos (vêm do array acima)
  const gratisVisivel = tipoAtual === "todos" || tipoAtual === "gratuitos";
  const filtrados = gratisVisivel ? courses.filter(c => combina(c.title + " " + (c.local || ""), c.category)) : [];
  displayCourses(filtrados);
  document.getElementById("secGratuitos").hidden = filtrados.length === 0;
  total += filtrados.length;

  // 2) Especializações e 3) Graduações (cards escritos no HTML)
  [
    { id: "secEspecializacoes", tipo: "especializacoes" },
    { id: "secGraduacoes", tipo: "graduacoes" }
  ].forEach(({ id, tipo }) => {
    const secao = document.getElementById(id);
    const tipoPermitido = tipoAtual === "todos" || tipoAtual === tipo;
    let visiveis = 0;

    secao.querySelectorAll(".curso-card").forEach(card => {
      const texto = [card.querySelector("h3"), ...card.querySelectorAll(".tag")]
        .map(el => el.textContent).join(" ");
      const mostrar = tipoPermitido && combina(texto, card.dataset.cat);
      card.hidden = !mostrar;
      if (mostrar) visiveis++;
    });

    secao.hidden = visiveis === 0;
    total += visiveis;
  });

  document.getElementById("semResultados").hidden = total > 0;
}

function showSection(id, atualizarHash = true) {
  if (!PAGINAS.includes(id)) id = "inicio";

  PAGINAS.forEach(p => {
    document.getElementById(p).hidden = (p !== id);
  });

  document.querySelectorAll("nav a").forEach(a => {
    const ativo = a.dataset.section === id;
    a.classList.toggle("ativo", ativo);
    if (ativo) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });

  if (atualizarHash && location.hash !== "#" + id) {
    history.pushState(null, "", "#" + id);
  }
}

function irParaCursos() {
  showSection("inicio");
  document.getElementById("cursos").scrollIntoView({ behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  filterCourses();

  // Navegação
  document.querySelectorAll("nav a").forEach(a => {
    a.addEventListener("click", e => {
      e.preventDefault();
      showSection(a.dataset.section);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Botão do hero
  document.getElementById("btnExplorar").addEventListener("click", irParaCursos);

  // Busca: botão, digitação e troca de categoria
  document.getElementById("btnBuscar").addEventListener("click", filterCourses);
  document.getElementById("search").addEventListener("input", filterCourses);
  document.getElementById("category").addEventListener("change", filterCourses);

  // Abas de tipo (Todos / Gratuitos / Especializações / Graduações)
  document.querySelectorAll(".aba").forEach(aba => {
    aba.addEventListener("click", () => {
      tipoAtual = aba.dataset.tipo;
      document.querySelectorAll(".aba").forEach(b => {
        const ativa = b === aba;
        b.classList.toggle("ativa", ativa);
        b.setAttribute("aria-pressed", ativa);
      });
      filterCourses();
    });
  });

  // Cards de áreas profissionais filtram os cursos
  document.querySelectorAll(".area").forEach(card => {
    const aplicar = () => {
      document.getElementById("category").value = card.dataset.cat;
      document.getElementById("search").value = "";
      filterCourses();
      document.getElementById("cursos").scrollIntoView({ behavior: "smooth" });
    };
    card.addEventListener("click", aplicar);
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); aplicar(); }
    });
  });

  // Página inicial conforme o endereço (#sobre, #equipe...)
  showSection(location.hash.slice(1) || "inicio", false);
});

window.addEventListener("popstate", () => {
  showSection(location.hash.slice(1) || "inicio", false);
});
