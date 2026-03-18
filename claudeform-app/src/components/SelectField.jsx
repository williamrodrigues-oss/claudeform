import { useEffect, useRef } from 'react'

export function SelectField({ step, value, onChange, error, autoFocus }) {
  const selectRef = useRef(null)

  useEffect(() => {
    if (autoFocus && selectRef.current) {
      setTimeout(() => selectRef.current?.focus(), 50)
    }
  }, [autoFocus, step.id])

  return (
    <div className="w-full mt-2">
      <div className="relative">
        <select
          ref={selectRef}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className={[
            'w-full px-5 py-4 rounded-2xl border-2 text-base font-medium bg-white',
            'appearance-none cursor-pointer transition-all duration-200 outline-none',
            'focus:ring-2 focus:ring-indigo-400/30 focus:ring-offset-0',
            !value ? 'text-slate-400' : 'text-slate-800',
            error
              ? 'border-red-400 focus:border-red-500'
              : 'border-slate-200 focus:border-indigo-500 hover:border-slate-300',
          ].join(' ')}
        >
          <option value="" disabled>
            {step.placeholder || 'Selecione uma opção...'}
          </option>
          {step.options?.map((option) => {
            const optionValue = typeof option === 'string' ? option : option.value
            const optionLabel = typeof option === 'string' ? option : option.label
            return (
              <option key={optionValue} value={optionValue}>
                {optionLabel}
              </option>
            )
          })}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
          <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-500 font-medium fade-in">
          {error}
        </p>
      )}
    </div>
  )
}
