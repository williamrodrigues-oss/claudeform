import { useEffect, useRef } from 'react'
import { applyPhoneMask } from '../utils/validation'

export function TextField({ step, value, onChange, error, autoFocus }) {
  const inputRef = useRef(null)

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [autoFocus, step.id])

  const handleChange = (e) => {
    let val = e.target.value
    if (step.type === 'phone') {
      val = applyPhoneMask(val)
    }
    onChange(val)
  }

  const inputType = step.type === 'email' ? 'email' : step.type === 'phone' ? 'tel' : 'text'

  return (
    <div className="w-full mt-2">
      <input
        ref={inputRef}
        type={inputType}
        inputMode={step.type === 'phone' ? 'numeric' : step.type === 'email' ? 'email' : 'text'}
        value={value || ''}
        onChange={handleChange}
        placeholder={step.placeholder || ''}
        autoComplete={
          step.type === 'email' ? 'email' :
          step.type === 'phone' ? 'tel' :
          step.id === 'nome' ? 'name' : 'off'
        }
        className={[
          'w-full px-5 py-4 rounded-2xl border-2 text-base font-medium placeholder-slate-400',
          'transition-all duration-200 outline-none bg-white',
          'focus:ring-2 focus:ring-indigo-400/30 focus:ring-offset-0',
          error
            ? 'border-red-400 focus:border-red-500'
            : 'border-slate-200 focus:border-indigo-500 hover:border-slate-300',
        ].join(' ')}
      />
      {error && (
        <p className="mt-2 text-sm text-red-500 font-medium fade-in">
          {error}
        </p>
      )}
    </div>
  )
}
