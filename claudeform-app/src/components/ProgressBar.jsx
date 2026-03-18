export function ProgressBar({ progress, currentStep, totalSteps }) {
  return (
    <div className="w-full px-5 pt-5 pb-2">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium text-slate-400 tracking-wide uppercase">
          Progresso
        </span>
        <span className="text-xs font-semibold text-indigo-500">
          {currentStep < totalSteps ? `${currentStep} de ${totalSteps}` : '✓ Concluído'}
        </span>
      </div>
      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="progress-bar-fill h-full rounded-full bg-indigo-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
