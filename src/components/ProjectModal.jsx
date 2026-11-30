import { useEffect } from 'react'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [project, onClose])

  if (!project) return null

  const details = project.details

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-white dark:bg-[#16181D] border border-[#e5e7eb] dark:border-[#2E3238] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e5e7eb] dark:border-[#2E3238] bg-[#fafafa] dark:bg-[#111216]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold tracking-wide uppercase bg-[#f0f0f0] dark:bg-[#20232A] text-[#374151] dark:text-[#D1D5DB] border border-[#e5e7eb] dark:border-[#2E3238] shrink-0">
              {project.label}
            </span>
            <span className="text-xs font-mono text-[#6b7280] dark:text-[#9CA3AF] truncate">
              {project.domain}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#6b7280] dark:text-[#9CA3AF] hover:text-[#111] dark:hover:text-white hover:bg-[#e5e7eb] dark:hover:bg-[#20232A] transition-colors cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#f9fafb] dark:bg-[#0E1014]">
          {/* Large Topology Preview */}
          <div className="rounded-xl overflow-hidden border border-[#e5e7eb] dark:border-[#2E3238] bg-white p-3 shadow-sm">
            <img
              src={project.image}
              alt={project.title}
              className="w-full max-h-[420px] object-contain mx-auto"
            />
          </div>

          {/* Title & Overview */}
          <div>
            <h3 className="text-xl font-bold text-[#111] dark:text-white">
              {project.title}
            </h3>
            {details?.subtitle && (
              <p className="text-xs font-mono text-[#6b7280] dark:text-[#9CA3AF] mt-1">
                {details.subtitle}
              </p>
            )}
            <p className="text-sm text-[#4b5563] dark:text-[#D1D5DB] leading-relaxed mt-3">
              {details?.overview || project.description}
            </p>
          </div>

          {/* Competency Units */}
          {details?.units?.length > 0 && (
            <div className="p-4 rounded-xl bg-white dark:bg-[#16181D] border border-[#e5e7eb] dark:border-[#2E3238]">
              <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-[#6b7280] dark:text-[#9CA3AF] mb-2.5">
                Competency Units Covered
              </h4>
              <div className="flex flex-wrap gap-2">
                {details.units.map((unit) => (
                  <span
                    key={unit}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#f3f4f6] dark:bg-[#0F1013] text-[#111] dark:text-[#E5E7EB] border border-[#e5e7eb] dark:border-[#2E3238]"
                  >
                    {unit}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Sections */}
          {details?.sections?.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {details.sections.map((sec) => (
                <div
                  key={sec.heading}
                  className="p-4 rounded-xl bg-white dark:bg-[#16181D] border border-[#e5e7eb] dark:border-[#2E3238]"
                >
                  <h4 className="text-sm font-semibold text-[#111] dark:text-white mb-2.5">
                    {sec.heading}
                  </h4>
                  <ul className="space-y-2 text-xs text-[#4b5563] dark:text-[#D1D5DB] leading-relaxed list-disc pl-4">
                    {sec.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-[#e5e7eb] dark:border-[#2E3238] bg-[#fafafa] dark:bg-[#111216] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 bg-white dark:bg-[#1A1D24] border border-[#e5e7eb] dark:border-[#2E3238] rounded text-[11px] font-mono text-[#4b5563] dark:text-[#9CA3AF]"
              >
                {t}
              </span>
            ))}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-medium bg-[#111] dark:bg-white text-white dark:text-[#111] hover:opacity-90 transition-opacity cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
