import { useState, useCallback, useRef } from 'react'
import { validateField } from '../utils/validation'

export function useForm(steps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [errors, setErrors] = useState({})
  const [direction, setDirection] = useState('forward')
  const [animating, setAnimating] = useState(false)

  // Ref to always have latest answers without stale closures
  const answersRef = useRef(answers)
  answersRef.current = answers

  const currentStep = steps[currentStepIndex]
  const totalSteps = steps.filter((s) => s.type !== 'success').length
  const progressSteps = steps.filter((s) => s.type !== 'success')
  const progressIndex = progressSteps.findIndex((s) => s.id === currentStep?.id)
  const progress =
    currentStep?.type === 'success'
      ? 100
      : ((progressIndex + 1) / totalSteps) * 100

  const resolveNextIndex = useCallback(
    (step, answerValue) => {
      if (!step.nextStep) return currentStepIndex + 1

      let targetId = null
      if (typeof step.nextStep === 'string') {
        targetId = step.nextStep
      } else if (typeof step.nextStep === 'object') {
        targetId = step.nextStep[answerValue] ?? step.nextStep['default'] ?? null
        if (!targetId) return currentStepIndex + 1
      }

      const idx = steps.findIndex((s) => s.id === targetId)
      return idx !== -1 ? idx : currentStepIndex + 1
    },
    [currentStepIndex, steps]
  )

  const setAnswer = useCallback((stepId, value) => {
    setAnswers((prev) => {
      const next = { ...prev, [stepId]: value }
      answersRef.current = next
      return next
    })
    setErrors((prev) => ({ ...prev, [stepId]: null }))
  }, [])

  /**
   * Advance to next step.
   * @param {string|undefined} overrideValue - use this answer value instead of state
   *   (useful for radio auto-advance before React re-renders)
   */
  const goNext = useCallback(
    (overrideValue) => {
      const step = currentStep
      const answer =
        overrideValue !== undefined ? overrideValue : answersRef.current[step.id]

      if (step.required && step.type !== 'success') {
        const error = validateField(step.type, answer)
        if (error) {
          setErrors((prev) => ({ ...prev, [step.id]: error }))
          return false
        }
      }

      const nextIdx = resolveNextIndex(step, answer)
      if (nextIdx >= steps.length) return false

      setDirection('forward')
      setAnimating(true)
      setTimeout(() => {
        setCurrentStepIndex(nextIdx)
        setAnimating(false)
      }, 280)

      return true
    },
    [currentStep, resolveNextIndex, steps.length]
  )

  const goBack = useCallback(() => {
    if (currentStepIndex === 0) return

    setDirection('back')
    setAnimating(true)
    setTimeout(() => {
      setCurrentStepIndex((prev) => prev - 1)
      setAnimating(false)
    }, 280)
  }, [currentStepIndex])

  const reset = useCallback(() => {
    setCurrentStepIndex(0)
    setAnswers({})
    answersRef.current = {}
    setErrors({})
    setDirection('forward')
  }, [])

  // Determine if next target is the success screen
  const currentAnswer = answers[currentStep?.id]
  const nextIdx = currentStep ? resolveNextIndex(currentStep, currentAnswer) : -1
  const isLastInput = nextIdx !== -1 && steps[nextIdx]?.type === 'success'

  return {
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
    isFirst: currentStepIndex === 0,
    isSuccess: currentStep?.type === 'success',
    isLastInput,
  }
}
