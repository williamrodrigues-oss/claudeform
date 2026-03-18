import { RadioField } from './RadioField'
import { TextField } from './TextField'
import { SelectField } from './SelectField'
import { SuccessScreen } from './SuccessScreen'

export function FormStep({ step, value, error, onChange, answers, onReset, animating, direction }) {
  const isInputStep = ['text', 'email', 'phone'].includes(step.type)
  const animClass = animating
    ? direction === 'forward' ? 'step-exit' : 'step-exit-back'
    : direction === 'forward' ? 'step-enter' : 'step-enter-back'

  if (step.type === 'success') {
    return (
      <div className={animClass}>
        <SuccessScreen step={step} answers={answers} onReset={onReset} />
      </div>
    )
  }

  return (
    <div className={`w-full flex flex-col gap-1 ${animClass}`}>
      {/* Question */}
      <div className="px-1 mb-1">
        <h2 className="text-xl font-bold text-slate-800 leading-snug">
          {step.title}
        </h2>
        {step.subtitle && (
          <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">
            {step.subtitle}
          </p>
        )}
      </div>

      {/* Field */}
      {step.type === 'radio' && (
        <RadioField step={step} value={value} onChange={onChange} />
      )}
      {isInputStep && (
        <TextField
          step={step}
          value={value}
          onChange={onChange}
          error={error}
          autoFocus
        />
      )}
      {step.type === 'select' && (
        <SelectField
          step={step}
          value={value}
          onChange={onChange}
          error={error}
          autoFocus
        />
      )}

      {/* Error for radio/select */}
      {step.type === 'radio' && error && (
        <p className="mt-1 text-sm text-red-500 font-medium px-1 fade-in">
          {error}
        </p>
      )}
    </div>
  )
}
