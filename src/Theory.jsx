import { THEORY } from './theory.js'

export default function Theory({ topicId, onBack }) {
  const theory = THEORY[topicId]

  if (!theory) {
    return (
      <div className="min-h-screen bg-[#0F1117] text-white p-6">
        <div className="max-w-2xl mx-auto">
          <button onClick={onBack} className="text-white/60 hover:text-white mb-6 text-sm">
            ← Назад к заданию
          </button>
          <p className="text-white/60">
            Для этой темы объяснение пока не готово. Скоро добавим.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0F1117] text-white p-6">
      <div className="max-w-2xl mx-auto">
        <button onClick={onBack} className="text-white/60 hover:text-white mb-6 text-sm">
          ← Назад к заданию
        </button>

        <p className="text-sm text-[#A29BFE] mb-1">Теория с нуля</p>
        <h1 className="text-3xl font-bold mb-8">{theory.title}</h1>

        <div className="space-y-4">
          {theory.steps.map((step, i) => (
            <div key={i} className="rounded-2xl bg-white/5 p-5">
              <p className="text-sm text-white/40 mb-2">Шаг {i + 1}</p>
              <h2 className="text-lg font-semibold mb-2">{step.heading}</h2>
              <p className="text-white/80 leading-relaxed whitespace-pre-line">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
