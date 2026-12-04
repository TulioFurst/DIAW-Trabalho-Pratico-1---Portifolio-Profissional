import { ExternalLink, Calendar, FolderGit2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function TimelineItem({ project, isLast }) {
  const { lang } = useLanguage();

  return (
    <div className="relative pl-8 sm:pl-10">
      {!isLast && (
        <span
          className="absolute left-[11px] sm:left-[15px] top-8 bottom-0 w-0.5 bg-stage-border"
          aria-hidden="true"
        />
      )}

      <span className="absolute left-0 sm:left-1 top-2 w-6 h-6 rounded-full bg-stage-surface border-2 border-pride-mint flex items-center justify-center shadow-[0_0_12px_rgba(38,206,170,0.3)]">
        <span className="w-2 h-2 rounded-full bg-pride-mint" />
      </span>

      <article className="p-6 rounded-2xl bg-stage-surface border border-stage-border hover:border-pride-mint/40 transition-all space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-stage-bg text-pride-mint border border-stage-border">
            <Calendar className="w-3.5 h-3.5" />
            {project.period}
          </span>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-pride-mint transition-colors"
            >
              <FolderGit2 className="w-4 h-4" />
              <span>{lang === 'pt' ? 'Repositório' : 'Repository'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <div>
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          <p className="text-gray-400 mt-2 text-sm sm:text-base leading-relaxed">
            {project.description}
          </p>
        </div>

        {project.image && (
          <div className="rounded-xl overflow-hidden border border-stage-border bg-stage-bg">
            <img
              src={project.image}
              alt={
                lang === 'pt'
                  ? `Prévia do projeto ${project.title}`
                  : `Preview of project ${project.title}`
              }
              className="w-full max-h-72 object-cover"
              onError={(e) => {
                e.currentTarget.parentElement.style.display = 'none';
              }}
            />
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          {project.techs.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-stage-bg border border-stage-border text-xs font-medium text-pride-ice"
            >
              {tech}
            </span>
          ))}
        </div>
      </article>
    </div>
  );
}