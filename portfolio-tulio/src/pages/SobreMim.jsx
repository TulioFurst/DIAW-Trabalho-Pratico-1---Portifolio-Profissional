import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Code2, Drama, Users, Globe, ArrowRight, Sparkles, Eye } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import PillarCard from '../components/PillarCard';

export default function SobreMim() {
  const { lang, setLang } = useLanguage();
  const [curtainOpen, setCurtainOpen] = useState(false);

  const content = {
    pt: {
      badge: 'Disponível para novos desafios e colaborações',
      greeting: 'Oiê! Eu sou o',
      role: 'Estudante de Engenharia de Software & Criador Digital',
      bio1: 'Sou estudante de Engenharia de Software na PUC Minas, com trajetória acadêmica iniciada em Ciência da Computação em 2023, o que me deu uma base sólida em algoritmos, bancos de dados e desenvolvimento web.',
      bio2: 'Minha formação anterior em Teatro e minha experiência com criação de conteúdo digital moldaram a forma como encaro a tecnologia: acredito que sistemas só fazem sentido quando são pensados para pessoas reais, com empatia, comunicação clara e estética cuidadosa.',
      bio3: 'Meu objetivo profissional é agregar à indústria de tecnologia promovendo diversidade, inclusão e um olhar mais humano no desenvolvimento de software e interfaces.',
      ctaProjects: 'Ver Linha do Tempo de Projetos',
      ctaContact: 'Entrar em Contato',
      curtainOpenLabel: 'Abrir Cortinas',
      curtainHint: 'Passe o mouse ou toque para abrir as cortinas',
      pillarsTitle: 'Minha Abordagem Multidisciplinar',
      pillars: [
        {
          icon: Code2,
          title: 'Engenharia de Software',
          description: 'Desenvolvimento web com React, integração com bancos de dados e construção de interfaces responsivas e acessíveis.',
          iconColor: 'text-pride-mint',
          borderHover: 'hover:border-pride-mint/50',
        },
        {
          icon: Users,
          title: 'Diversidade, Inclusão & UX',
          description: 'Compromisso com tecnologia acessível e representativa, colocando a experiência humana e social no centro de cada decisão técnica.',
          iconColor: 'text-pride-sky',
          borderHover: 'hover:border-pride-sky/50',
        },
        {
          icon: Drama,
          title: 'Artes Cênicas & Criação Digital',
          description: 'Bagagem em teatro e produção audiovisual aplicada à comunicação em equipe, storytelling e design de interfaces envolventes.',
          iconColor: 'text-pride-indigo',
          borderHover: 'hover:border-pride-indigo/50',
        },
      ],
      skillsTitle: 'Tecnologias & Ferramentas',
    },
    en: {
      badge: 'Open to new challenges and collaborations',
      greeting: "Hey! I'm",
      role: 'Software Engineering Student & Digital Creator',
      bio1: 'I am a Software Engineering student at PUC Minas, having started my academic journey in Computer Science in 2023, which gave me a solid foundation in logic, algorithms, and web development.',
      bio2: 'My previous background in Theater and experience in digital content creation shaped how I approach technology: I believe software only makes sense when designed for real people, with empathy, clear communication, and thoughtful aesthetics.',
      bio3: 'My career goal is to contribute to the tech industry by championing diversity, inclusion, and a more human-centered perspective in software and UI engineering.',
      ctaProjects: 'View Project Timeline',
      ctaContact: 'Get in Touch',
      curtainOpenLabel: 'Open Curtains',
      curtainHint: 'Hover or tap to open the curtains',
      pillarsTitle: 'My Multidisciplinary Approach',
      pillars: [
        {
          icon: Code2,
          title: 'Software Engineering',
          description: 'Web development with React, database integration, and building responsive, accessible interfaces.',
          iconColor: 'text-pride-mint',
          borderHover: 'hover:border-pride-mint/50',
        },
        {
          icon: Users,
          title: 'Diversity, Inclusion & UX',
          description: 'Commitment to accessible and representative technology, placing human and social impact at the core of every technical decision.',
          iconColor: 'text-pride-sky',
          borderHover: 'hover:border-pride-sky/50',
        },
        {
          icon: Drama,
          title: 'Performing Arts & Digital Creation',
          description: 'Theater and audiovisual production background applied to team communication, storytelling, and engaging interface design.',
          iconColor: 'text-pride-indigo',
          borderHover: 'hover:border-pride-indigo/50',
        },
      ],
      skillsTitle: 'Technologies & Tools',
    },
  };

  const t = content[lang];

  const skills = [
    'React', 'Vite', 'JavaScript (ES6+)', 'Tailwind CSS',
    'HTML5 & CSS3', 'Python', 'SQL / Banco de Dados', 'Git & GitHub',
    'UI/UX & Acessibilidade', 'Produção Audiovisual',
  ];

  const curtainPleatsStyle = {
    backgroundColor: '#044E3E',
    backgroundImage:
      'repeating-linear-gradient(90deg, rgb(7, 141, 112) 0px, rgb(3, 56, 44) 14px, rgb(20, 168, 136) 24px, rgb(7, 141, 112) 36px)',
  };

  return (
    <div className="space-y-16">
      <section className="relative">
        <div className="absolute -top-10 -left-10 w-72 h-72 bg-pride-emerald/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-20 right-0 w-64 h-64 bg-pride-indigo/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex justify-end mb-6">
          <div className="inline-flex items-center bg-stage-surface border border-stage-border rounded-full p-1">
            <Globe className="w-4 h-4 text-gray-400 ml-2.5 mr-1.5" />
            <button
              type="button"
              onClick={() => setLang('pt')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                lang === 'pt'
                  ? 'bg-pride-mint text-stage-bg shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              PT-BR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                lang === 'en'
                  ? 'bg-pride-mint text-stage-bg shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              EN-US
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stage-surface border border-stage-border text-xs font-medium text-pride-ice">
              <Sparkles className="w-3.5 h-3.5 text-pride-mint" />
              <span>{t.badge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {t.greeting}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pride-emerald via-pride-mint to-pride-indigo">
                Túlio
              </span>
              .
            </h1>

            <h2 className="text-xl sm:text-2xl font-medium text-gray-300">
              {t.role}
            </h2>

            <div className="space-y-4 text-gray-400 leading-relaxed text-base sm:text-lg">
              <p>{t.bio1}</p>
              <p>{t.bio2}</p>
              <p className="text-gray-200 font-medium border-l-2 border-pride-mint pl-4">
                {t.bio3}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/projetos"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-pride-emerald to-pride-mint hover:opacity-90 text-stage-bg font-bold transition-all shadow-[0_0_20px_rgba(38,206,170,0.25)]"
              >
                {t.ctaProjects}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contato"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-stage-surface hover:bg-stage-border text-gray-200 border border-stage-border font-medium transition-all"
              >
                {t.ctaContact}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              onMouseEnter={() => setCurtainOpen(true)}
              onMouseLeave={() => setCurtainOpen(false)}
              onClick={() => setCurtainOpen((prev) => !prev)}
              className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-2xl overflow-hidden border-2 border-stage-border hover:border-pride-mint/60 shadow-[0_0_40px_rgba(7,141,112,0.2)] cursor-pointer select-none bg-stage-surface"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-pride-mint/20 via-transparent to-stage-bg z-0" />

              <img
                src="/foto-tulio.jpeg"
                alt="Foto de Túlio"
                className={`w-full h-full object-cover transition-transform duration-700 ${
                  curtainOpen ? 'scale-100' : 'scale-110'
                }`}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />

              <div
                style={curtainPleatsStyle}
                className="absolute top-0 left-0 right-0 h-7 z-30 border-b-2 border-pride-ice/30 shadow-md"
              />

              <div
                style={curtainPleatsStyle}
                className={`absolute top-0 bottom-0 left-0 w-1/2 z-20 transition-transform duration-700 ease-in-out border-r border-pride-ice/20 shadow-2xl ${
                  curtainOpen ? '-translate-x-[82%]' : 'translate-x-0'
                }`}
              />

              <div
                style={curtainPleatsStyle}
                className={`absolute top-0 bottom-0 right-0 w-1/2 z-20 transition-transform duration-700 ease-in-out border-l border-pride-ice/20 shadow-2xl ${
                  curtainOpen ? 'translate-x-[82%]' : 'translate-x-0'
                }`}
              />

              <div
                className={`absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none transition-opacity duration-300 ${
                  curtainOpen ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <div className="px-4 py-2.5 rounded-xl bg-stage-bg/85 backdrop-blur-md border border-pride-mint/40 flex items-center gap-2 shadow-lg">
                  <Drama className="w-4 h-4 text-pride-mint" />
                  <span className="text-xs font-semibold text-white tracking-wide">
                    {t.curtainOpenLabel}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-500 mt-3 flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-pride-mint" />
              <span>{t.curtainHint}</span>
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h3 className="text-xl font-bold text-white border-l-4 border-pride-mint pl-3">
          {t.pillarsTitle}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.pillars.map((pillar) => (
            <PillarCard key={pillar.title} {...pillar} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold text-white border-l-4 border-pride-indigo pl-3">
          {t.skillsTitle}
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-3.5 py-1.5 rounded-lg bg-stage-surface border border-stage-border text-sm text-gray-300 hover:border-pride-mint/50 hover:text-white transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}