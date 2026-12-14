import { useState } from 'react'
import { TASKS } from './tasks.js'
import { TOPICS } from './topics.js'
import { recordAttempt } from './storage.js'

// берём по одному заданию из первых 5 тем — этого хватит для стартовой диагностики
const DIAG_TOPIC_IDS = ['t1', 't2', 't3', 't4', 't5']
const DIAG_TASKS = DIAG_TOPIC_IDS.map(
  (tid) => TASKS.find((t) => t.topicId === tid)
).filter(Boolean)

export default function Diagnostic({ onFinish }) {
  const [step, setStep] = useState(0)
  const [value, setValue] = useState('')
  const [done, setDone] = useState(false)

  const task = DIAG_TASKS[step]

  function normalize(s) {
    return s.trim().replace(',', '.').replace(/\s+/g, '')
  }

  function answer() {
    const ok = normalize(value) === normalize(task.answer)
    recordAttempt(task.id, ok)

    if (step + 1 < DIAG_TASKS.length) {
      setStep(step + 1)
      setValue('')
    } else {
      setDone(true)
    }
  }

  if (done) {
    return (
      <div className="min-h-screen bg-[#0F1117] text-white p-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-2">Диагностика завершена</h2>
          <p className="text-white/60 mb-6">
            Мы запомнили твои ответы и уже подобрали, что тренировать в первую очередь.
          </p>
          <button
            onClick={onFinish}
            className="w-full bg-[#6C5CE7] hover:bg-[#7D6FF0] transition px-6 py-3 rounded-xl font-medium"
          >
            Перейти к дашборду →
          </button>
        </div>
      </div>
    )
  }

  const topic = TOPICS.find((t) => t.id === task.topicId)

  return (
    <div className="min-h-screen bg-[#0F1117] text-white p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-semibold">Диагностика</h2>
          <span className="text-white/50 text-sm">
            {step + 1} / {DIAG_TASKS.length}
          </span>
        </div>

        {/* прогресс-бар диагностики */}
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-6">
          <div
            className="h-full bg-[#6C5CE7] rounded-full transition-all"
            style={{ width: `${((step + 1) / DIAG_TASKS.length) * 100}%` }}
          />
        </div>

        <p className="text-sm text-white/50 mb-2">
          Задание {task.examNumber} · {topic?.name}
        </p>

        <div className="rounded-2xl bg-white/5 p-6 mb-4">
          <p className="text-lg leading-relaxed">{task.text}</p>
        </div>

        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Введите ответ"
          className="w-full rounded-xl bg-white/5 border border-white/20 px-4 py-3 text-white outline-none focus:border-[#6C5CE7] mb-4"
        />

        <button
          onClick={answer}
          disabled={!value.trim()}
          className="w-full bg-[#6C5CE7] hover:bg-[#7D6FF0] disabled:opacity-40 disabled:cursor-not-allowed transition px-6 py-3 rounded-xl font-medium"
        >
          Ответить
        </button>
      </div>
    </div>
  )
}
