import { MathText } from './MathText'

export const IDK = -1

/** One multiple-choice question with an "I don't know" option and an explanation after answering. */
export function McQuestion({
  prompt,
  options,
  answer,
  explanation,
  picked,
  onPick,
  allowIdk = true,
}: {
  prompt: string
  options: string[]
  answer: number
  explanation: string
  picked: number | undefined
  onPick: (choice: number) => void
  allowIdk?: boolean
}) {
  const answered = picked !== undefined
  return (
    <div className="space-y-3">
      <MathText src={prompt} className="text-[16px] text-zinc-100" />
      <div className="grid gap-2">
        {options.map((o, k) => {
          let style = 'border-zinc-700 text-zinc-200 active:bg-zinc-800'
          if (answered && k === answer) style = 'border-teal-400 bg-teal-400/10 text-teal-100'
          else if (answered && k === picked) style = 'border-rose-400 bg-rose-400/10 text-rose-100'
          else if (answered) style = 'border-zinc-800 text-zinc-500'
          return (
            <button key={k} type="button" onClick={() => onPick(k)} disabled={answered} className={`min-h-12 rounded-xl border px-4 py-2 text-left text-[15px] ${style}`}>
              <MathText src={o} />
            </button>
          )
        })}
        {allowIdk && (
          <button
            type="button"
            onClick={() => onPick(IDK)}
            disabled={answered}
            className={`min-h-11 rounded-xl border border-dashed px-4 text-[15px] ${picked === IDK ? 'border-zinc-400 text-zinc-200' : 'border-zinc-700 text-zinc-400'} disabled:opacity-60`}
          >
            I don't know
          </button>
        )}
      </div>
      {answered && (
        <div className={`rounded-xl p-4 text-sm ${picked === answer ? 'bg-teal-400/10' : 'bg-zinc-900'}`}>
          <div className={`mb-1 font-semibold ${picked === answer ? 'text-teal-300' : 'text-zinc-200'}`}>
            {picked === answer ? 'Correct.' : picked === IDK ? 'Here is the idea:' : 'Not quite.'}
          </div>
          <MathText src={explanation} className="text-zinc-300" />
        </div>
      )}
    </div>
  )
}
