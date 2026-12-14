import { useState } from 'react'
import { TASKS } from './tasks.js'
import { TOPICS } from './topics.js'
import { loadProgress, recordAttempt } from './storage.js'

export default function Mistakes({ onBack }) {
  const state = loadProgress()
  const [index, setIndex] = useState(0)
  const [value, setValue] = useState('')
  const [checked, setChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  const lastAttemptByTask = {}
  for (const a of state.attempts) {
    lastAttemptByTask[a.taskId] = a.correct
  }

  const mistakeTasks = TASKS.filter(
    (t) => lastAttemptByTask[t.id] === false
  )

  const task = mistakeTasks[index]

  if (!task) {
    return (
      <div className="min-h-screen bg-[#0F1117] text-white p-4 sm:p-6">
        <div className="max-w-2xl mx-auto">
          <button onClick={onBack} className="text-white/60 hover:text-white mb-6 text-sm py-2">
            ← Назад к дашборду
          </button>
          <p className="text-white/60">Ошибок нет — так держать!</p>
        </div>
      </div>
    )
  }

  const topic = TOPICS.find((t) => t.id === task.topicId)

  function normalize(s) {
    return s.trim().replace(',', '.').replace(/\s+/g, '')
  }

  function check() {
    const ok = normalize(value) === normalize(task.answer)
    setIsCorrect(ok)
    setChecked(true)
    recordAttempt(task.id, ok)
  }

  function next() {
    setIndex((i) => (i + 1) % mistakeTasks.length)
    setValue('')
    setChecked(false)
    setIsCorrect(false)
  }

  return (
    <div className="min-h-screen bg-[#0F1117] text-white p-4 sm:p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <button onClick={onBack} className="text-white/60 hover:text-white text-sm py-2">
            ← Назад к дашборду
          </button>
          <span className="text-sm text-white/50">
            {index + 1} / {mistakeTasks.length}
          </span>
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
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
                backgroundSize: `${task.gridSize || 16}px ${task.gridSize || 16}px`,
                backgroundColor: '#141821',
              }}
              dangerouslySetInnerHTML={{ __html: task.image }}
            />
          )}
        </div>

        <div className="mb-4">
          <input
            type="text"
            inputMode="decimal"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={checked}
            placeholder="Введите ответ"
            className="w-full rounded-xl bg-white/5 border border-white/20 px-4 py-3 text-base text-white outline-none focus:border-[#6C5CE7] disabled:opacity-60"
          />
        </div>

        {!checked ? (
          <button
            onClick={check}
            disabled={!value.trim()}
            className="w-full bg-[#6C5CE7] hover:bg-[#7D6FF0] disabled:opacity-40 disabled:cursor-not-allowed transition px-6 py-3.5 rounded-xl font-medium text-base"
          >
            Проверить
          </button>
        ) : (
          <div className="space-y-3">
            <div
              className={`rounded-xl p-4 ${
                isCorrect
                  ? 'bg-[#51CF66]/15 border border-[#51CF66]/40'
                  : 'bg-[#FF6B6B]/15 border border-[#FF6B6B]/40'
              }`}
            >
              <p className="font-semibold mb-1">
                {isCorrect ? 'Верно!' : 'Неверно'}
              </p>
              {!isCorrect && (
                <p className="text-white/70 text-sm">
                  Правильный ответ: {task.answer}
                </p>
              )}
            </div>

            <div className="rounded-xl bg-white/5 p-4">
              <p className="text-sm text-white/50 mb-1">Разбор</p>
              <p
                className="text-sm text-white/80 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: task.solution }}
              />
            </div>

            <button
              onClick={next}
              className="w-full bg-[#6C5CE7] hover:bg-[#7D6FF0] transition px-6 py-3.5 rounded-xl font-medium text-base"
            >
              Следующее задание →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
