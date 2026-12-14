import { useState } from 'react'
import { TASKS } from './tasks.js'
import { TOPICS } from './topics.js'
import { loadProgress, recordAttempt } from './storage.js'

export default function Mistakes({ onBack }) {
  const [selectedTopic, setSelectedTopic] = useState(null) // null = все темы
  const [index, setIndex] = useState(0)
  const [states, setStates] = useState({})

  const state = loadProgress()
  const lastAttemptByTask = {}
  for (const a of state.attempts) {
    lastAttemptByTask[a.taskId] = a.correct
  }

  const allMistakes = TASKS.filter((t) => lastAttemptByTask[t.id] === false)
  const mistakeTasks = selectedTopic
    ? allMistakes.filter((t) => t.topicId === selectedTopic)
    : allMistakes

  const task = mistakeTasks[index]

  function selectTopic(topicId) {
    setSelectedTopic(topicId)
    setIndex(0)
  }

  function go(newIndex) {
    if (newIndex < 0) newIndex = 0
    if (newIndex >= mistakeTasks.length) newIndex = mistakeTasks.length - 1
    setIndex(newIndex)
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-[#0F1117] text-white p-4 sm:p-6">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <button onClick={onBack} className="text-white/60 hover:text-white text-sm py-2">
              ← Назад к дашборду
            </button>
          </div>

          {/* панель тем */}
          <div className="mb-4">
            <p className="text-xs text-white/40 mb-2">Задание ЕГЭ</p>
            <div className="flex flex-wrap gap-1">
              <button
                onClick={() => selectTopic(null)}
                className={`h-8 px-3 rounded-lg text-xs font-medium transition ${
                  selectedTopic === null
                    ? 'bg-[#6C5CE7] text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                Все
              </button>
              {TOPICS.map((t) => {
                const has = allMistakes.some((m) => m.topicId === t.id)
                return (
                  <button
                    key={t.id}
                    onClick={() => selectTopic(t.id)}
                    title={t.name}
                    className={`min-w-[34px] h-8 px-2 rounded-lg text-xs font-medium transition ${
                      t.id === selectedTopic
                        ? 'bg-[#6C5CE7] text-white'
                        : has
                        ? 'bg-[#FF6B6B]/20 text-[#FFB3B3] hover:bg-[#FF6B6B]/30'
                        : 'bg-white/5 text-white/40 hover:bg-white/10'
                    }`}
                  >
                    {t.examNumber}
                  </button>
                )
              })}
            </div>
          </div>

          <p className="text-white/60">
            {selectedTopic
              ? 'В этой теме ошибок нет — так держать!'
              : 'Ошибок нет — так держать!'}
          </p>
        </div>
      </div>
    )
  }

  const topic = TOPICS.find((t) => t.id === task.topicId)
  const taskKey = task.id
  const cur = states[taskKey] || { value: '', checked: false, isCorrect: false }

  function normalize(s) {
    return s.trim().replace(',', '.').replace(/\s+/g, '')
  }

  function setField(patch) {
    setStates((prev) => ({ ...prev, [taskKey]: { ...cur, ...patch } }))
  }

  function check() {
    const ok = normalize(cur.value) === normalize(task.answer)
    setField({ checked: true, isCorrect: ok })
    recordAttempt(task.id, ok)
  }

  return (
    <div className="min-h-screen bg-[#0F1117] text-white p-4 sm:p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <button onClick={onBack} className="text-white/60 hover:text-white text-sm py-2">
            ← Назад к дашборду
          </button>
          <span className="text-sm text-white/50">
            {index + 1} / {mistakeTasks.length}
          </span>
        </div>

        {/* панель тем */}
        <div className="mb-4">
          <p className="text-xs text-white/40 mb-2">Задание ЕГЭ</p>
          <div className="flex flex-wrap gap-1">
            <button
              onClick={() => selectTopic(null)}
              className={`h-8 px-3 rounded-lg text-xs font-medium transition ${
                selectedTopic === null
                  ? 'bg-[#6C5CE7] text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              Все
            </button>
            {TOPICS.map((t) => {
              const has = allMistakes.some((m) => m.topicId === t.id)
              return (
                <button
                  key={t.id}
                  onClick={() => selectTopic(t.id)}
                  title={t.name}
                  className={`min-w-[34px] h-8 px-2 rounded-lg text-xs font-medium transition ${
                    t.id === selectedTopic
                      ? 'bg-[#6C5CE7] text-white'
                      : has
                      ? 'bg-[#FF6B6B]/20 text-[#FFB3B3] hover:bg-[#FF6B6B]/30'
                      : 'bg-white/5 text-white/40 hover:bg-white/10'
                  }`}
                >
                  {t.examNumber}
                </button>
              )
            })}
          </div>
        </div>

        <p className="text-sm text-white/50 mb-2">
          Задание {task.examNumber} · {topic?.name}
        </p>

        {/* панель номеров заданий */}
        <div className="flex flex-wrap gap-1 mb-3">
          {mistakeTasks.map((m, i) => {
            const st = states[m.id]
            return (
              <button
                key={m.id}
                onClick={() => go(i)}
                className={`min-w-[32px] h-8 px-2 rounded-lg text-xs font-medium transition ${
                  i === index
                    ? 'bg-[#6C5CE7] text-white'
                    : st?.checked
                    ? st.isCorrect
                      ? 'bg-[#51CF66]/25 text-[#51CF66]'
                      : 'bg-[#FF6B6B]/25 text-[#FF6B6B]'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {i + 1}
              </button>
            )
          })}
        </div>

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

        <div className="mb-4">
          <input
            type="text"
            inputMode="decimal"
            value={cur.value}
            onChange={(e) => setField({ value: e.target.value })}
            disabled={cur.checked}
            placeholder="Введите ответ"
            className="w-full rounded-xl bg-white/5 border border-white/20 px-4 py-3 text-base text-white outline-none focus:border-[#6C5CE7] disabled:opacity-60"
          />
        </div>

        {!cur.checked ? (
          <button
            onClick={check}
            disabled={!cur.value.trim()}
            className="w-full bg-[#6C5CE7] hover:bg-[#7D6FF0] disabled:opacity-40 disabled:cursor-not-allowed transition px-6 py-3.5 rounded-xl font-medium text-base"
          >
            Проверить
          </button>
        ) : (
          <div className="space-y-3">
            <div
              className={`rounded-xl p-4 ${
                cur.isCorrect
                  ? 'bg-[#51CF66]/15 border border-[#51CF66]/40'
                  : 'bg-[#FF6B6B]/15 border border-[#FF6B6B]/40'
              }`}
            >
              <p className="font-semibold mb-1">
                {cur.isCorrect ? 'Верно!' : 'Неверно'}
              </p>
              {!cur.isCorrect && (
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
          </div>
        )}

        {/* навигация */}
        <div className="flex gap-3 mt-4">
          <button
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition text-sm font-medium"
          >
            ← Назад
          </button>
          <button
            onClick={() => go(index + 1)}
            disabled={index === mistakeTasks.length - 1}
            className="flex-1 px-4 py-3 rounded-xl bg-[#6C5CE7] hover:bg-[#7D6FF0] disabled:opacity-30 disabled:cursor-not-allowed transition text-sm font-medium"
          >
            Вперёд →
          </button>
        </div>
      </div>
    </div>
  )
}
