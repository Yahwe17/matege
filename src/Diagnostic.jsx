import { useState } from 'react'
import { TASKS } from './tasks.js'
import { TOPICS } from './topics.js'
import { recordAttempt } from './storage.js'

const DIAG_TOPIC_IDS = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6']
const DIAG_TASKS = DIAG_TOPIC_IDS.map(
  (tid) => TASKS.find((t) => t.topicId === tid)
).filter(Boolean)

const SKIP_KEY = 'matege_diag_skipped'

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
      localStorage.setItem(SKIP_KEY, '1')
      setDone(true)
    }
  }

  function skip() {
    localStorage.setItem(SKIP_KEY, '1')
    onFinish()
  }

  if (done) {
    return (
      <div className="min-h-screen bg-[#0F1117] text-white p-4 sm:p-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold mb-2">Диагностика завершена</h2>
          <p className="text-white/60 mb-6 text-sm sm:text-base">
            Мы запомнили твои ответы и уже подобрали, что тренировать в первую очередь.
          </p>
          <button
            onClick={onFinish}
            className="w-full bg-[#6C5CE7] hover:bg-[#7D6FF0] transition px-6 py-3.5 rounded-xl font-medium"
          >
            Перейти к дашборду →
          </button>
        </div>
      </div>
    )
  }

  const topic = TOPICS.find((t) => t.id === task.topicId)

  return (
    <div className="min-h-screen bg-[#0F1117] text-white p-4 sm:p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl font-semibold">Диагностика</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={skip}
              className="text-xs text-white/50 hover:text-white underline underline-offset-4"
            >
              Пропустить диагностику →
            </button>
            <span className="text-white/50 text-sm">
              {step + 1} / {DIAG_TASKS.length}
            </span>
          </div>
        </div>

        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-6">
          <div
            className="h-full bg-[#6C5CE7] rounded-full transition-all"
            style={{ width: `${((step + 1) / DIAG_TASKS.length) * 100}%` }}
          />
        </div>

        <p className="text-sm text-white/50 mb-2">
          Задание {task.examNumber} · {topic?.name}
        </p>

        <div className="rounded-2xl bg-white/5 p-4 sm:p-6 mb-4">
          <p
            className="text-base sm:text-lg leading-relaxed"
            dangerouslySetInnerHTML={{ __html: task.text }}
          />
          {task.image && (
            <div
              className="mt-4 flex justify-center rounded-xl p-2 sm:p-3 overflow-x-auto"
              style={{ backgroundColor: '#141821' }}
              dangerouslySetInnerHTML={{ __html: task.image }}
            />
          )}
        </div>

        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Введите ответ"
          className="w-full rounded-xl bg-white/5 border border-white/20 px-4 py-3 text-base text-white outline-none focus:border-[#6C5CE7] mb-4"
        />

        <button
          onClick={answer}
          disabled={!value.trim()}
          className="w-full bg-[#6C5CE7] hover:bg-[#7D6FF0] disabled:opacity-40 disabled:cursor-not-allowed transition px-6 py-3.5 rounded-xl font-medium"
        >
          Ответить
        </button>

        <div className="mt-4 text-center">
          <button
            onClick={skip}
            className="text-sm text-white/40 hover:text-white underline underline-offset-4 py-2"
          >
            Пропустить диагностику
          </button>
        </div>
      </div>
    </div>
  )
}
