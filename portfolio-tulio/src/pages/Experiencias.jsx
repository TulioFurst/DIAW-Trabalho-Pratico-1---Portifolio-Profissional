import { useLanguage } from '../context/LanguageContext';
import ExperienceCard from '../components/ExperienceCard';

const CONTENT = {
  pt: {
    titlePrefix: 'Experiências &',
    titleHighlight: 'Trajetória',
    subtitle:
      'Vivências acadêmicas, monitorias, eventos universitários, produção digital e formação multidisciplinar que moldam minha atuação na tecnologia.',
    experiences: [
      {
        id: 'eng-software',
        type: 'academic',
        role: 'Graduando em Engenharia de Software',
        organization: 'PUC Minas (Pontifícia Universidade Católica de Minas Gerais)',
        period: '2026 — Atual',
        description:
          'Desenvolvimento de sistemas web, engenharia de requisitos, interação humano-computador (IHC) e arquitetura de software com foco em metodologias ágeis e qualidade de interface.',
        tags: ['Engenharia de Software', 'Desenvolvimento Web', 'IHC', 'React'],
      },
      {
        id: 'extensao-2026',
        type: 'extension',
        role: 'Participante de Projeto de Extensão Universitária',
        organization: 'PUC Minas & E.E. Barão do Rio Branco',
        period: '2026',
        description:
          'Atuação em iniciativa de extensão voltada à aplicação prática de tecnologia e inclusão digital na comunidade escolar, exercitando levantamento de demandas e comunicação.',
        tags: ['Extensão Universitária', 'Impacto Social', 'Comunicação'],
      },
      {
        id: 'ciencia-computacao',
        type: 'academic',
        role: 'Bacharelado em Ciência da Computação (Base Acadêmica)',
        organization: 'PUC Minas (Pontifícia Universidade Católica de Minas Gerais)',
        period: '2023 — 2026',
        description:
          'Formação inicial em algoritmos, estruturas de dados, programação modular, arquitetura de computadores e fundamentos da computação antes da migração para Engenharia de Software.',
        tags: ['Algoritmos', 'Estruturas de Dados', 'Lógica de Programação', 'SQL'],
      },
      {
        id: 'mostra-cursos',
        type: 'extension',
        role: 'Representante / Monitor do Curso na Mostra de Cursos',
        organization: 'PUC Minas — Ciência da Computação',
        period: '2024',
        description:
          'Atuação na recepção de estudantes e visitantes no estande da graduação durante a Mostra de Cursos da universidade, apresentando a grade curricular, projetos acadêmicos e tirando dúvidas sobre a área de tecnologia.',
        tags: ['Comunicação', 'Evento Acadêmico', 'Divulgação Científica'],
      },
      {
        id: 'monitoria-aeds1',
        type: 'academic',
        role: 'Monitor Acadêmico — Algoritmos e Estruturas de Dados I (AEDS I)',
        organization: 'PUC Minas — Departamento de Ciência da Computação',
        period: '2024/1',
        description:
          'Apoio pedagógico aos estudantes da disciplina, auxiliando na resolução de exercícios de lógica, depuração de código, estruturas de dados fundamentais e boas práticas de programação.',
        tags: ['AEDS I', 'Algoritmos', 'Estruturas de Dados', 'Didática'],
      },
      {
        id: 'criacao-conteudo',
        type: 'work',
        role: 'Produtor de Conteúdo Digital, Editor Audiovisual & Organizador de Eventos',
        organization: 'Atuação Independente / Plataformas Digitais',
        period: '2013 — Atual',
        description:
          'Planejamento criativo, edição de vídeo e áudio multi-trilha, design gráfico de interfaces/miniaturas e organização de torneios e transmissões ao vivo com gestão de comunidade.',
        tags: ['Produção Audiovisual', 'Design Visual', 'Gestão de Comunidades', 'Eventos'],
      },
      {
        id: 'teatro',
        type: 'education',
        role: 'Formação em Artes Cênicas / Teatro',
        organization: 'Formação Anterior',
        period: 'Concluído',
        description:
          'Desenvolvimento de expressão comunicativa, trabalho colaborativo, direção criativa e empatia com o público — competências aplicadas diretamente no design de experiência do usuário (UX).',
        tags: ['Comunicação', 'Trabalho em Equipe', 'Criatividade', 'UX Mindset'],
      },
    ],
  },
  en: {
    titlePrefix: 'Experience &',
    titleHighlight: 'Journey',
    subtitle:
      'Academic experiences, teaching assistantships, university events, digital production, and multidisciplinary background shaping how I approach software.',
    experiences: [
      {
        id: 'eng-software',
        type: 'academic',
        role: 'Software Engineering Undergraduate Student',
        organization: 'PUC Minas (Pontifical Catholic University of Minas Gerais)',
        period: '2026 — Present',
        description:
          'Web systems development, requirements engineering, human-computer interaction (HCI), and software architecture focused on agile workflows and interface quality.',
        tags: ['Software Engineering', 'Web Development', 'HCI', 'React'],
      },
      {
        id: 'extensao-2026',
        type: 'extension',
        role: 'University Extension Project Participant',
        organization: 'PUC Minas & E.E. Barão do Rio Branco',
        period: '2026',
        description:
          'Hands-on extension initiative focused on practical technology application and digital inclusion in the school community, practicing requirements discovery and communication.',
        tags: ['University Extension', 'Social Impact', 'Communication'],
      },
      {
        id: 'ciencia-computacao',
        type: 'academic',
        role: 'B.Sc. in Computer Science (Academic Foundation)',
        organization: 'PUC Minas (Pontifical Catholic University of Minas Gerais)',
        period: '2023 — 2026',
        description:
          'Foundational training in algorithms, data structures, modular programming, computer architecture, and computing fundamentals prior to transferring into Software Engineering.',
        tags: ['Algorithms', 'Data Structures', 'Programming Logic', 'SQL'],
      },
      {
        id: 'mostra-cursos',
        type: 'extension',
        role: 'Course Representative / Monitor at Mostra de Cursos',
        organization: 'PUC Minas — Computer Science',
        period: '2024',
        description:
          'Welcomed prospective students and visitors at the degree booth during the university course showcase, presenting curriculum structure, academic projects, and answering questions about tech.',
        tags: ['Communication', 'Academic Event', 'Science Outreach'],
      },
      {
        id: 'monitoria-aeds1',
        type: 'academic',
        role: 'Teaching Assistant — Algorithms and Data Structures I (AEDS I)',
        organization: 'PUC Minas — Department of Computer Science',
        period: '2024/1',
        description:
          'Academic support for students in the course, helping with logic problem-solving, code debugging, core data structures, and programming best practices.',
        tags: ['AEDS I', 'Algorithms', 'Data Structures', 'Mentoring'],
      },
      {
        id: 'criacao-conteudo',
        type: 'work',
        role: 'Digital Content Creator, Audiovisual Editor & Event Organizer',
        organization: 'Independent / Digital Platforms',
        period: '2013 — Present',
        description:
          'Creative planning, multi-track video and audio editing, graphic/thumbnail design, and organizing tournaments and livestreams with active community management.',
        tags: ['Audiovisual Production', 'Visual Design', 'Community Management', 'Events'],
      },
      {
        id: 'teatro',
        type: 'education',
        role: 'Performing Arts / Theater Training',
        organization: 'Prior Education',
        period: 'Completed',
        description:
          'Development of expressive communication, collaborative teamwork, creative direction, and audience empathy — skills applied directly to user experience (UX) design.',
        tags: ['Communication', 'Teamwork', 'Creativity', 'UX Mindset'],
      },
    ],
  },
};

export default function Experiencias() {
  const { lang } = useLanguage();
  const current = CONTENT[lang];

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          {current.titlePrefix}{' '}
          <span className="text-pride-mint">{current.titleHighlight}</span>
        </h1>
        <p className="text-gray-400 max-w-2xl">{current.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {current.experiences.map((exp) => (
          <ExperienceCard key={exp.id} experience={exp} />
        ))}
      </div>
    </div>
  );
}