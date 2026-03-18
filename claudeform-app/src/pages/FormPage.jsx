import { useState } from 'react'
import { formConfig } from '../config/formConfig'
import { useForm } from '../hooks/useForm'
import { useUTM } from '../hooks/useUTM'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { sendToWebhook } from '../utils/webhook'
import { FormCard } from '../components/FormCard'
import { ProgressBar } from '../components/ProgressBar'
import { FormStep } from '../components/FormStep'
import { Navigation } from '../components/Navigation'

const { steps, webhookUrl, brand } = formConfig

export function FormPage() {
  const utms = useUTM()
  const { save, clear } = useLocalStorage()
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  const {
    currentStep,
    currentStepIndex,
    answers,
    answersRef,
    errors,
    direction,
    animating,
    progress,
    totalSteps,
    progressIndex,
    setAnswer,
    goNext,
    goBack,
    reset,
    isFirst,
    isSuccess,
    isLastInput,
  } = useForm(steps)

  const handleAnswer = (value) => {
    setAnswer(currentStep.id, value)
    save({ stepIndex: currentStepIndex, answers: { ...answers, [currentStep.id]: value } })
  }

  const submitAndAdvance = async (answerValue) => {
    setLoading(true)
    setSubmitError(null)
    try {
      const allAnswers = { ...answersRef.current, [currentStep.id]: answerValue }
      await sendToWebhook(webhookUrl, allAnswers, utms)
      clear()
      goNext(answerValue)
    } catch {
      setSubmitError('Erro ao enviar. Por favor, tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleNext = async () => {
    if (isLastInput) {
      await submitAndAdvance(answers[currentStep.id])
      return
    }
    goNext()
  }

  // Radio auto-advance: select then move forward after brief delay
  const handleRadioChange = async (value) => {
    handleAnswer(value)
    setTimeout(async () => {
      if (isLastInput) {
        await submitAndAdvance(value)
        return
      }
      goNext(value)
    }, 220)
  }

  const handleReset = () => {
    clear()
    reset()
    setSubmitError(null)
  }

  return (
    <div className="min-h-svh w-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40">
      {/* Welcome header — first step only */}
      {isFirst && !isSuccess && (brand.welcomeTitle || brand.welcomeSubtitle) && (
        <div className="text-center mb-8 px-4 fade-in max-w-sm">
          {brand.welcomeTitle && (
            <h1 className="text-2xl font-bold text-slate-800 leading-tight">
              {brand.welcomeTitle}
            </h1>
          )}
          {brand.welcomeSubtitle && (
            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              {brand.welcomeSubtitle}
            </p>
          )}
        </div>
      )}

      <FormCard brand={isFirst ? brand : null}>
        {/* Progress bar */}
        {!isSuccess && (
          <ProgressBar
            progress={progress}
            currentStep={progressIndex + 1}
            totalSteps={totalSteps}
          />
        )}

        {/* Form content */}
        <div className="px-5 pt-4 pb-6 min-h-[300px] flex flex-col">
          <FormStep
            key={currentStep.id}
            step={currentStep}
            value={answers[currentStep.id]}
            error={errors[currentStep.id]}
            onChange={currentStep.type === 'radio' ? handleRadioChange : handleAnswer}
            answers={answers}
            onReset={handleReset}
            animating={animating}
            direction={direction}
          />

          {/* Navigation */}
          {!isSuccess && (
            <Navigation
              isFirst={isFirst}
              isSuccess={isSuccess}
              isLast={isLastInput}
              onNext={handleNext}
              onBack={goBack}
              loading={loading}
            />
          )}

          {/* Submit error */}
          {submitError && (
            <p className="mt-3 text-sm text-red-500 font-medium text-center fade-in">
              {submitError}
            </p>
          )}
        </div>
      </FormCard>

      {/* Step indicator dots */}
      {!isSuccess && (
        <div className="flex gap-1.5 mt-5 fade-in">
          {steps
            .filter((s) => s.type !== 'success')
            .map((s, i) => (
              <div
                key={s.id}
                className={[
                  'rounded-full transition-all duration-300',
                  i === progressIndex
                    ? 'w-5 h-1.5 bg-indigo-500'
                    : i < progressIndex
                    ? 'w-1.5 h-1.5 bg-indigo-300'
                    : 'w-1.5 h-1.5 bg-slate-200',
                ].join(' ')}
              />
            ))}
        </div>
      )}

      {/* Privacy note */}
      <p className="mt-4 text-xs text-slate-400 text-center max-w-xs">
        Seus dados estão seguros e não serão compartilhados com terceiros.
      </p>
    </div>
  )
}
