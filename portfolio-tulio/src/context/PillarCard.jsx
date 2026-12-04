export default function PillarCard({ icon: Icon, title, description, iconColor, borderHover }) {
  return (
    <div
      className={`p-6 rounded-2xl bg-stage-surface border border-stage-border transition-all duration-300 ${borderHover}`}
    >
      <div className="w-12 h-12 rounded-xl bg-stage-bg border border-stage-border flex items-center justify-center mb-4">
        <Icon className={`w-6 h-6 ${iconColor}`} />
      </div>
      <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
      <p className="text-sm text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
}