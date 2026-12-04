import { useState } from 'react';
import { Filter } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import TimelineItem from '../components/TimelineItem';

const PROJECTS = [
  {
    id: 'cinesearch',
    period: '2024/1 — TI2',
    title: 'CineSearch',
    description:
      'Plataforma web colaborativa para busca e descoberta de filmes, com organização de catálogo e interface voltada à experiência do usuário.',
    techs: ['JavaScript', 'HTML5', 'CSS3', 'Git'],
    githubUrl: 'https://github.com/TulioFurst',
    image: '/projects/print01.png',
  },
  {
    id: 'integrals',
    period: '2024/2 — Cálculo II',
    title: 'Calculadora de Integrais em Python',
    description:
      'Ferramenta desenvolvida para apoiar o estudo e a resolução de integrais matemáticas, unindo lógica computacional e apoio acadêmico.',
    techs: ['Python', 'Matemática', 'Git'],
    githubUrl: 'https://github.com/TulioFurst',
    image: '/projects/print03.png',
  },
  {
    id: 'alvorecer-digital',
    period: '2025/2 — Banco de Dados',
    title: 'Alvorecer Digital',
    description:
      'Sistema estruturado com modelagem e persistência de dados para gestão de informações, aplicando conceitos de banco de dados relacional.',
    techs: ['SQL', 'Banco de Dados', 'Git'],
    githubUrl: 'https://github.com/TulioFurst',
    image: '/projects/print02.png',
  },
];

export default function Projetos() {
  const { lang } = useLanguage();
  const [selectedTech, setSelectedTech] = useState('Todos');

  const allLabel = lang === 'pt' ? 'Todos' : 'All';
  const techs = [allLabel, ...Array.from(new Set(PROJECTS.flatMap((p) => p.techs)))];

  const filteredProjects =
    selectedTech === allLabel
      ? PROJECTS
      : PROJECTS.filter((p) => p.techs.includes(selectedTech));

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

      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs text-gray-400 mr-1">
          <Filter className="w-3.5 h-3.5 text-pride-mint" />
          {lang === 'pt' ? 'Filtrar:' : 'Filter:'}
        </span>
        {techs.map((tech) => (
          <button
            key={tech}
            type="button"
            onClick={() => setSelectedTech(tech)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
              selectedTech === tech
                ? 'bg-pride-mint text-stage-bg border-pride-mint'
                : 'bg-stage-surface text-gray-300 border-stage-border hover:border-pride-mint/50'
            }`}
          >
            {tech}
          </button>
        ))}
      </div>

      <div className="space-y-8">
        {filteredProjects.map((project, index) => (
          <TimelineItem
            key={project.id}
            project={project}
            isLast={index === filteredProjects.length - 1}
          />
        ))}
      </div>
    </div>
  );
}