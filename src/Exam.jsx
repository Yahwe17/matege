import { useState, useEffect } from 'react'
import { TASKS } from './tasks.js'
import { TOPICS } from './topics.js'
import { recordAttempt, saveExamResult } from './storage.js'

function buildExam() {
  return TOPICS.map((topic) => {
    const task = TASKS.find((t) => t.topicId === topic.id)
    return task
  }).filter(Boolean)
}

export default function Exam({ onBack }) {
  const [tasks] = useState(buildExam())
  const [index, setIndex] = useState(0)
  const [value, setValue] = useState('')
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(235 * 60)
  const [finished, setFinished] = useState(false)
  const [warnEmpty, setWarnEmpty] = useState(false)

  const task = tasks[index]

  useEffect(() => {
    if (finished) return
    const id = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(id)
          finish()
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(id)
  }, [finished])

  function normalize(s) {
    return s.trim().replace(',', '.').replace(/\s+/g, '')
  }

  function goTo(newIndex) {
    setAnswers((prev) => ({ ...prev, [task.id]: value }))
    setIndex(newIndex)
    setValue(answers[tasks[newIndex]?.id] || '')
    setWarnEmpty(false)
  }

  function handleNext() {
    if (!value.trim()) {
      setWarnEmpty(true)
      return
    }
    if (index + 1 < tasks.length) {
      goTo(index + 1)
    } else {
      finish()
    }
  }

  function handlePrev() {
    if (index > 0) goTo(index - 1)
  }

  function finish() {
    if (finished) return
    const result = tasks.map((t) => {
      const userAnswer = answers[t.id] ?? (t.id === task.id ? value : '')
      const correct = normalize(userAnswer) === normalize(t.answer)
      recordAttempt(t.id, correct)
      return { task: t, userAnswer, correct }
    })
    saveExamResult({
      date: Date.now(),
      total: tasks.length,
      correct: result.filter((r) => r.correct).length,
      details: result,
    })
    setFinished(true)
  }

  if (finished) {
    return (
      <div className="min-h-screen bg-[#0F1117] text-white p-4 sm:p-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Экзамен завершён</h2>
          <p className="text-white/60 mb-6">
            Твои ответы записаны. Дашборд обновится при возврате.
          </p>
          <button
            onClick={onBack}
            className="w-full bg-[#6C5CE7] hover:bg-[#7D6FF0] transition px-6 py-3.5 rounded-xl font-medium text-base"
          >
            ← На дашборд
          </button>
        </div>
      </div>
    )
  }

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0')
  const ss = String(timeLeft % 60).padStart(2, '0')
  const timeWarn = timeLeft < 300

  return (
    <div className="min-h-screen bg-[#0F1117] text-white p-4 sm:p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <button onClick={finish} className="text-white/60 hover:text-white text-sm py-2">
            Завершить экзамен
          </button>
          <div className={`font-mono text-lg sm:text-xl font-semibold ${timeWarn ? 'text-[#FF6B6B]' : ''}`}>
            {mm}:{ss}
          </div>
        </div>

        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-6">
          <div
            className="h-full bg-[#6C5CE7] rounded-full transition-all"
            style={{ width: `${((index + 1) / tasks.length) * 100}%` }}
          />
        </div>

        <p className="text-sm text-white/50 mb-2">
          Задание {index + 1} из {tasks.length} · ЕГЭ №{task.examNumber}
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

        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            if (warnEmpty) setWarnEmpty(false)
          }}
          placeholder="Введите ответ"
          className={`w-full rounded-xl bg-white/5 border px-4 py-3 text-base text-white outline-none mb-2 ${
            warnEmpty ? 'border-[#FF6B6B]' : 'border-white/20 focus:border-[#6C5CE7]'
          }`}
        />

        {warnEmpty && (
          <p className="text-[#FF6B6B] text-sm mb-4">
            Поле не заполнено. Введите ответ или перейдите к другому заданию.
          </p>
        )}

        {!warnEmpty && <div className="mb-4" />}

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handlePrev}
            disabled={index === 0}
            className="w-full sm:w-auto px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition text-sm"
          >
            ← Назад
          </button>
          <button
            onClick={handleNext}
            className="flex-1 bg-[#6C5CE7] hover:bg-[#7D6FF0] transition px-6 py-3.5 rounded-xl font-medium text-base"
          >
            {index + 1 < tasks.length ? 'Сохранить и дальше →' : 'Завершить и проверить'}
          </button>
        </div>
      </div>
    </div>
  )
}
