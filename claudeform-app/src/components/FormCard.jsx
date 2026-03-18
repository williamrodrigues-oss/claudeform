/**
 * Wrapper card that holds the form — provides visual container.
 */
export function FormCard({ children, brand }) {
  return (
    <div className="w-full max-w-md mx-auto">
      {/* Brand header */}
      {brand && (
        <div className="flex items-center justify-center mb-6 fade-in">
          {brand.logo ? (
            <img src={brand.logo} alt={brand.name} className="h-8" />
          ) : (
            <span className="text-lg font-bold text-slate-700 tracking-tight">
              {brand.name}
            </span>
          )}
        </div>
      )}

      {/* Card */}
      <div className="bg-white rounded-3xl shadow-xl shadow-slate-900/8 border border-slate-100 overflow-hidden">
        {children}
      </div>
    </div>
  )
}
