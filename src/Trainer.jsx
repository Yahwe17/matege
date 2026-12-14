import { useState } from 'react'
import { TASKS } from './tasks.js'
import { TOPICS } from './topics.js'
import { recordAttempt } from './storage.js'
import { generateTask, GENERATORS } from './generators.js'
import Theory from './Theory.jsx'

export default function Trainer({ topicId, onBack }) {
  const isGenerated = Boolean(GENERATORS[topicId])
  const topic = TOPICS.find((t) => t.id === topicId)

  const staticTasks = TASKS.filter((t) => t.topicId === topicId)
  const [tasks, setTasks] = useState(staticTasks)
  const [genTask, setGenTask] = useState(() => (isGenerated ? generateTask(topicId) : null))
  const [index, setIndex] = useState(0)
  const [value, setValue] = useState('')
  const [checked, setChecked] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [showTheory, setShowTheory] = useState(false)

  const task = isGenerated ? genTask : tasks[index]

  if (showTheory) {
    return <Theory topicId={topicId} onBack={() => setShowTheory(false)} />
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-[#0F1117] text-white p-4 sm:p-6">
        <div className="max-w-2xl mx-auto">
          <button onClick={onBack} className="text-white/60 hover:text-white mb-6 py-2">
            ← Назад
          </button>
          <p className="text-white/60">Для этой темы пока нет заданий.</p>
        </div>
      </div>
    )
  }

  function normalize(s) {
    return s.trim().replace(',', '.').replace(/\s+/g, '')
  }

  function check() {
    const ok = normalize(value) === normalize(task.answer)
    setIsCorrect(ok)
    setChecked(true)
    recordAttempt(task.id || `${topicId}-gen`, ok)
  }

  function next() {
    if (isGenerated) {
      setGenTask(generateTask(topicId))
    } else {
      setIndex((i) => (i + 1) % tasks.length)
    }
    setValue('')
    setChecked(false)
    setIsCorrect(false)
  }

  function shuffle() {
    if (isGenerated) {
      setGenTask(generateTask(topicId))
      setValue('')
      setChecked(false)
      setIsCorrect(false)
      return
    }
    const copy = [...tasks]
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    setTasks(copy)
    setIndex(0)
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
          <button
            onClick={shuffle}
            className="text-white/50 hover:text-white text-sm py-2"
          >
            🔀 {isGenerated ? 'Новое задание' : 'Перемешать'}
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-3">
          <p className="text-sm text-white/50">
            Задание {task.examNumber || topic?.examNumber} · {topic?.name}
            {isGenerated && ' · уникальное'}
          </p>
          <button
            onClick={() => setShowTheory(true)}
            className="text-sm text-[#A29BFE] hover:text-white text-left sm:text-right py-1"
          >
            📘 Объяснить тему
          </button>
        </div>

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
              {isGenerated ? 'Новое задание →' : 'Следующее задание →'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
