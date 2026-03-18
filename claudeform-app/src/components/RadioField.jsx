export function RadioField({ step, value, onChange }) {
  return (
    <div className="grid grid-cols-1 gap-3 w-full mt-2">
      {step.options.map((option) => {
        const optionValue = typeof option === 'string' ? option : option.value
        const optionLabel = typeof option === 'string' ? option : option.label
        const optionIcon = typeof option === 'object' ? option.icon : null
        const isSelected = value === optionValue

        return (
          <button
            key={optionValue}
            type="button"
            onClick={() => onChange(optionValue)}
            className={[
              'flex items-center gap-4 w-full px-5 py-4 rounded-2xl border-2 text-left transition-all duration-200 cursor-pointer group',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2',
              isSelected
                ? 'border-indigo-500 bg-indigo-50 shadow-sm'
                : 'border-slate-200 bg-white hover:border-indigo-300 hover:shadow-sm',
            ].join(' ')}
          >
            {/* Radio indicator */}
            <span
              className={[
                'flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200',
                isSelected
                  ? 'border-indigo-500 bg-indigo-500'
                  : 'border-slate-300 group-hover:border-indigo-400',
              ].join(' ')}
            >
              {isSelected && (
                <span className="w-2 h-2 rounded-full bg-white" />
              )}
            </span>

            {/* Icon */}
            {optionIcon && (
              <span className="text-xl flex-shrink-0 leading-none">{optionIcon}</span>
            )}

            {/* Label */}
            <span
              className={[
                'font-medium text-base leading-snug transition-colors duration-200',
                isSelected ? 'text-indigo-700' : 'text-slate-700 group-hover:text-slate-900',
              ].join(' ')}
            >
              {optionLabel}
            </span>
          </button>
        )
      })}
    </div>
  )
}
