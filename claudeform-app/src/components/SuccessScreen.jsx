export function SuccessScreen({ step, answers, onReset }) {
  const nome = answers?.nome ? `, ${answers.nome.split(' ')[0]}` : ''

  return (
    <div className="flex flex-col items-center text-center px-4 py-8 gap-6 fade-in">
      {/* Success Icon */}
      <div className="success-bounce">
        <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center">
          <svg className="w-10 h-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      {/* Text */}
      <div className="space-y-3">
        <h2 className="text-2xl font-bold text-slate-800 leading-snug">
          {step.title.replace('!', `${nome}!`)}
        </h2>
        {step.subtitle && (
          <p className="text-slate-500 text-base leading-relaxed max-w-xs mx-auto">
            {step.subtitle}
          </p>
        )}
      </div>

      {/* Divider */}
      <div className="w-12 h-1 rounded-full bg-emerald-200" />

      {/* Summary chips */}
      <div className="flex flex-wrap gap-2 justify-center max-w-xs">
        {Object.entries(answers).slice(0, 5).map(([key, val]) => (
          <span
            key={key}
            className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full"
          >
            {String(val)}
          </span>
        ))}
      </div>

      {/* Reset */}
      <button
        type="button"
        onClick={onReset}
        className="mt-2 text-sm text-slate-400 hover:text-slate-600 underline underline-offset-2 transition-colors"
      >
        Enviar outra resposta
      </button>
    </div>
  )
}
