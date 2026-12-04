import { Briefcase, GraduationCap, Sparkles, Calendar } from 'lucide-react';

function getExperienceIcon(type) {
  switch (type) {
    case 'academic':
    case 'education':
      return <GraduationCap className="w-5 h-5 text-pride-mint" />;
    case 'extension':
      return <Sparkles className="w-5 h-5 text-pride-sky" />;
    default:
      return <Briefcase className="w-5 h-5 text-pride-indigo" />;
  }
}

export default function ExperienceCard({ experience }) {
  return (
    <article className="bg-stage-surface border border-stage-border rounded-2xl p-6 hover:border-pride-mint/40 transition-all duration-300">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-stage-bg border border-stage-border shrink-0 mt-1">
            {getExperienceIcon(experience.type)}
          </div>
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-white">{experience.role}</h2>
            <p className="text-sm font-medium text-pride-mint">
              {experience.organization}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 bg-stage-bg px-3 py-1.5 rounded-lg border border-stage-border self-start shrink-0">
          <Calendar className="w-3.5 h-3.5 text-pride-sky" />
          {experience.period}
        </span>
      </div>

      <p className="text-gray-400 text-sm sm:text-base leading-relaxed mt-4 sm:pl-16">
        {experience.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-4 sm:pl-16">
        {experience.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-md bg-stage-bg border border-stage-border text-xs text-gray-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}