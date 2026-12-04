import { useLanguage } from '../context/LanguageContext';
import TimelineItem from '../components/TimeLineItem';

const PROJECTS = [
  {
    id: 'cinesearch',
    period: '2024/1 — TI2',
    title: 'CineSearch',
    description: {
      pt: 'Plataforma web colaborativa para busca e descoberta de filmes, com organização de catálogo e interface voltada à experiência do usuário.',
      en: 'Collaborative web platform for searching and discovering movies, featuring catalog organization and a user-focused interface.',
    },
    techs: {
      pt: ['JavaScript', 'HTML5', 'CSS3', 'Git'],
      en: ['JavaScript', 'HTML5', 'CSS3', 'Git'],
    },
    githubUrl: 'https://github.com/TulioFurst',
    image: '/projects/print01.png',
  },
  {
    id: 'integrals',
    period: {
      pt: '2024/2 — Cálculo II',
      en: '2024/2 — Calculus II',
    },
    title: {
      pt: 'Calculadora de Integrais em Python',
      en: 'Python Integral Calculator',
    },
    description: {
      pt: 'Ferramenta desenvolvida para apoiar o estudo e a resolução de integrais matemáticas, unindo lógica computacional e apoio acadêmico.',
      en: 'Tool built to support studying and solving mathematical integrals, combining computational logic with academic assistance.',
    },
    techs: {
      pt: ['Python', 'Matemática', 'Git'],
      en: ['Python', 'Mathematics', 'Git'],
    },
    githubUrl: 'https://github.com/TulioFurst',
    image: '/projects/print03.png',
  },
  {
    id: 'alvorecer-digital',
    period: {
      pt: '2025/2 — Banco de Dados',
      en: '2025/2 — Databases',
    },
    title: 'Alvorecer Digital',
    description: {
      pt: 'Sistema estruturado com modelagem e persistência de dados para gestão de informações, aplicando conceitos de banco de dados relacional.',
      en: 'Structured system with data modeling and persistence for information management, applying relational database concepts.',
    },
    techs: {
      pt: ['SQL', 'Banco de Dados', 'Git'],
      en: ['SQL', 'Databases', 'Git'],
    },
    githubUrl: 'https://github.com/TulioFurst',
    image: '/projects/print02.png',
  },
];

export default function Projetos() {
  const { lang } = useLanguage();

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          {lang === 'pt' ? 'Linha do Tempo de Projetos' : 'Project Timeline'}
        </h1>
        <p className="text-gray-400 max-w-2xl">
          {lang === 'pt'
            ? 'Esta é uma seleção de alguns dos principais projetos acadêmicos e práticos que desenvolvi ao longo da minha trajetória na PUC Minas, organizados em ordem cronológica.'
            : 'Here is a selection of some of the main academic and practical projects I built during my journey at PUC Minas, ordered chronologically.'}
        </p>
      </header>

      <div className="space-y-8">
        {PROJECTS.map((project, index) => {
          const localizedProject = {
            ...project,
            period: typeof project.period === 'object' ? project.period[lang] : project.period,
            title: typeof project.title === 'object' ? project.title[lang] : project.title,
            description: project.description[lang],
            techs: project.techs[lang],
          };

          return (
            <TimelineItem
              key={project.id}
              project={localizedProject}
              isLast={index === PROJECTS.length - 1}
            />
          );
        })}
      </div>
    </div>
  );
}