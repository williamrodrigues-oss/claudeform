export function Navigation({ isFirst, isSuccess, isLast, onNext, onBack, loading }) {
  if (isSuccess) return null

  return (
    <div className="flex items-center gap-3 w-full mt-6">
      {/* Back button */}
      {!isFirst && (
        <button
          type="button"
          onClick={onBack}
          disabled={loading}
          className="flex items-center justify-center w-12 h-12 rounded-2xl border-2 border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700 active:scale-95 transition-all duration-200 flex-shrink-0 disabled:opacity-50"
          aria-label="Voltar"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* Next / Submit button */}
      <button
        type="button"
        onClick={onNext}
        disabled={loading}
        className={[
          'flex items-center justify-center gap-2 flex-1 h-12 rounded-2xl font-semibold text-base text-white',
          'bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 active:scale-[0.98]',
          'shadow-md shadow-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/30',
          'transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed',
        ].join(' ')}
      >
        {loading ? (
          <>
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Enviando...
          </>
        ) : isLast ? (
          <>
            Enviar
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </>
        ) : (
          <>
            Próximo
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </>
        )}
      </button>
    </div>
  )
}
