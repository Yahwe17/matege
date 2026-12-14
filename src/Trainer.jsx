import { useState } from 'react'
import { TASKS } from './tasks.js'
import { TOPICS } from './topics.js'
import { recordAttempt } from './storage.js'
import { generateTask, GENERATORS } from './generators.js'
import Theory from './Theory.jsx'

function TrainerBody({ topicId, onBack, onSelectTopic }) {
  const isGenerated = Boolean(GENERATORS[topicId])
  const topic = TOPICS.find((t) => t.id === topicId)

  const staticTasks = TASKS.filter((t) => t.topicId === topicId)

  const [genTasks, setGenTasks] = useState(() => (isGenerated ? [generateTask(topicId)] : []))
  const [staticList, setStaticList] = useState(staticTasks)

  const tasks = isGenerated ? genTasks : staticList
  const [index, setIndex] = useState(0)
  const [states, setStates] = useState({})
  const [showTheory, setShowTheory] = useState(false)

  const task = tasks[index]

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

  const taskKey = isGenerated ? `gen-${index}` : task.id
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
    recordAttempt(task.id || `${topicId}-gen`, ok)
  }

  function addGenerated() {
    const nt = generateTask(topicId)
    setGenTasks((arr) => [...arr, nt])
    setIndex(tasks.length)
  }

  function go(newIndex) {
    if (newIndex < 0) newIndex = 0
    if (newIndex >= tasks.length) {
      if (isGenerated) {
        addGenerated()
      } else {
        newIndex = tasks.length - 1
      }
    }
    if (newIndex >= 0 && newIndex < tasks.length) {
      setIndex(newIndex)
    }
  }

  function next() {
    if (index + 1 < tasks.length) {
      setIndex(index + 1)
    } else if (isGenerated) {
      addGenerated()
    }
  }

  function prev() {
    if (index > 0) setIndex(index - 1)
  }

  function shuffle() {
    if (isGenerated) {
      addGenerated()
    } else {
      const copy = [...staticList]
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[copy[i], copy[j]] = [copy[j], copy[i]]
      }
      setStaticList(copy)
      setIndex(0)
      setStates({})
    }
  }

  const total = tasks.length
  const nums = total <= 30
    ? Array.from({ length: total }, (_, i) => i)
    : Array.from({ length: 30 }, (_, i) => i + (index > 15 ? index - 15 : 0)).filter((i) => i < total)

  return (
    <div className="min-h-screen bg-[#0F1117] text-white p-4 sm:p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-4">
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

        {/* переключатель тем 1–12 */}
        <div className="mb-4">
          <p className="text-xs text-white/40 mb-2">Задание ЕГЭ</p>
          <div className="flex flex-wrap gap-1">
            {TOPICS.map((t) => (
              <button
                key={t.id}
                onClick={() => onSelectTopic(t.id)}
                title={t.name}
                className={`min-w-[34px] h-8 px-2 rounded-lg text-xs font-medium transition ${
                  t.id === topicId
                    ? 'bg-[#6C5CE7] text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {t.examNumber}
              </button>
            ))}
          </div>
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

        {/* панель номеров заданий внутри темы */}
        <div className="flex flex-wrap gap-1 mb-3">
          {nums.map((i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`min-w-[32px] h-8 px-2 rounded-lg text-xs font-medium transition ${
                i === index
                  ? 'bg-[#6C5CE7] text-white'
                  : states[isGenerated ? `gen-${i}` : tasks[i].id]?.checked
                  ? states[isGenerated ? `gen-${i}` : tasks[i].id].isCorrect
                    ? 'bg-[#51CF66]/25 text-[#51CF66]'
                    : 'bg-[#FF6B6B]/25 text-[#FF6B6B]'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              {i + 1}
            </button>
          ))}
          {isGenerated && (
            <button
              onClick={addGenerated}
              className="min-w-[32px] h-8 px-2 rounded-lg text-xs font-medium bg-white/5 text-white/60 hover:bg-white/10"
              title="Новое задание"
            >
              +
            </button>
          )}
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

        <div className="flex gap-3 mt-4">
          <button
            onClick={prev}
            disabled={index === 0}
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition text-sm font-medium"
          >
            ← Назад
          </button>
          <button
            onClick={next}
            disabled={!isGenerated && index === tasks.length - 1}
            className="flex-1 px-4 py-3 rounded-xl bg-[#6C5CE7] hover:bg-[#7D6FF0] disabled:opacity-30 disabled:cursor-not-allowed transition text-sm font-medium"
          >
            {isGenerated && index === tasks.length - 1 ? 'Новое задание →' : 'Вперёд →'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Trainer({ topicId: initialTopicId, onBack }) {
  const [topicId, setTopicId] = useState(initialTopicId)
  return (
    <TrainerBody
      key={topicId}
      topicId={topicId}
      onBack={onBack}
      onSelectTopic={setTopicId}
    />
  )
}
