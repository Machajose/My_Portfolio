import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

// An illustration of the Hakiki idea with an invented claim. It is not the product itself.
const fields = [
  { key: 'member', label: 'Member number', bad: 'Not filled in', good: 'SHA-DEMO-0042', cost: 20, why: 'The payer cannot match this claim to a member.' },
  { key: 'code', label: 'Diagnosis code', bad: 'Malaria', good: 'B50.9', cost: 20, why: 'Use an ICD-10 code, not the name of the illness.' },
  { key: 'date', label: 'Discharge date', bad: '2 May (admitted 4 May)', good: '6 May', cost: 20, why: 'Discharge cannot come before admission.' },
  { key: 'total', label: 'Total claimed', bad: 'KSh 7,400', good: 'KSh 6,900', cost: 10, why: 'The total does not match the sum of the items.', warn: true },
]

export default function ClaimCheck() {
  const [checked, setChecked] = useState(false)
  const [fixed, setFixed] = useState({})

  const score = 100 - fields.reduce((sum, f) => sum + (fixed[f.key] ? 0 : f.cost), 0)
  const errorsLeft = fields.filter((f) => !f.warn && !fixed[f.key]).length
  const tone = score >= 90 ? '#1f8a6d' : score >= 60 ? '#b7791f' : '#c2365b'

  return (
    <div className="rounded-3xl bg-white p-5 text-ink shadow-2xl sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-bold">Try the idea on a sample claim</h3>
          <p className="text-sm text-ink/60">Invented data. A simplified illustration, not the live product.</p>
        </div>
        <div className="relative size-20 shrink-0" aria-live="polite">
          <svg viewBox="0 0 80 80" className="-rotate-90">
            <circle cx="40" cy="40" r="34" fill="none" stroke="#dcebe6" strokeWidth="8" />
            <motion.circle
              cx="40" cy="40" r="34" fill="none" strokeWidth="8" strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: checked ? score / 100 : 0, stroke: tone }}
              transition={{ duration: 0.7 }}
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center font-display text-xl font-bold">
            {checked ? score : '?'}
          </span>
        </div>
      </div>

      <ul className="mt-5 divide-y divide-ink/10">
        {fields.map((f, i) => {
          const ok = fixed[f.key]
          return (
            <li key={f.key} className="py-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-ink/60">{f.label}</span>
                <motion.span key={ok ? 'g' : 'b'} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="text-right font-semibold">
                  {ok ? f.good : f.bad}
                </motion.span>
              </div>
              <AnimatePresence initial={false}>
                {checked && !ok && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1, transition: { delay: i * 0.12 } }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className={`mt-2 flex items-center justify-between gap-3 rounded-xl p-3 text-sm ${f.warn ? 'bg-amber-50' : 'bg-rose-50'}`}>
                      <span>{f.warn ? 'Warning: ' : 'Error: '}{f.why}</span>
                      <button onClick={() => setFixed((s) => ({ ...s, [f.key]: true }))} className="shrink-0 rounded-full bg-ink px-4 py-1.5 font-semibold text-white">
                        Fix
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        {!checked ? (
          <button onClick={() => setChecked(true)} className="btn bg-violet text-white">Check this claim</button>
        ) : (
          <>
            <p className="font-semibold" style={{ color: tone }}>
              {errorsLeft ? `${errorsLeft} ${errorsLeft === 1 ? 'error' : 'errors'} to fix before submitting` : 'Ready to submit'}
            </p>
            <button onClick={() => { setChecked(false); setFixed({}) }} className="ml-auto text-sm underline">Start again</button>
          </>
        )}
      </div>
    </div>
  )
}
