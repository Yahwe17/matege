import { useState } from 'react'
import { PART2 } from './part2.js'

export default function Part2({ onBack }) {
  const [selectedTopic, setSelectedTopic] = useState(13)
  const [index, setIndex] = useState(0)
  const [showSolution, setShowSolution] = useState(false)
  const [userAnswer, setUserAnswer] = useState('')
  const [saved, setSaved] = useState({})

  const topics = [13, 14, 15, 16, 17, 18, 19]
  const tasks = PART2.filter((t) => t.examNumber === selectedTopic)
  const task = tasks[index]

  function selectTopic(num) {
    setSelectedTopic(num)
    setIndex(0)
    setShowSolution(false)
    setUserAnswer('')
  }

  function go(newIndex) {
    if (newIndex < 0) newIndex = 0
    if (newIndex >= tasks.length) newIndex = tasks.length - 1
    setIndex(newIndex)
    setShowSolution(false)
    setUserAnswer('')
  }

  function saveAnswer() {
    setSaved((prev) => ({ ...prev, [task.id]: userAnswer }))
  }

  return (
    <div className="min-h-screen bg-[#0F1117] text-white p-4 sm:p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-4">
          <button onClick={onBack} className="text-white/60 hover:text-white text-sm py-2">
            ← Назад к дашборду
          </button>
          <span className="text-sm text-white/50">
            {index + 1} / {tasks.length}
          </span>
        </div>

        {/* панель тем */}
        <div className="mb-4">
          <p className="text-xs text-white/40 mb-2">Задание с развёрнутым ответом</p>
          <div className="flex flex-wrap gap-1">
            {topics.map((num) => (
              <button
                key={num}
                onClick={() => selectTopic(num)}
                className={`min-w-[36px] h-9 px-2 rounded-lg text-sm font-medium transition ${
                  num === selectedTopic
                    ? 'bg-[#6C5CE7] text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-white/50 mb-2">
          Задание {task.examNumber} · {task.name} · до {task.maxScore} баллов
        </p>

        {/* панель номеров заданий внутри темы */}
        <div className="flex flex-wrap gap-1 mb-3">
          {tasks.map((t, i) => (
            <button
              key={t.id}
              onClick={() => go(i)}
              className={`min-w-[32px] h-8 px-2 rounded-lg text-xs font-medium transition ${
                i === index ? 'bg-[#6C5CE7] text-white' : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-white/5 p-4 sm:p-6 mb-4">
          <p
            className="text-base sm:text-lg leading-relaxed"
            dangerouslySetInnerHTML={{ __html: task.text }}
          />
        </div>

        <div className="mb-4">
          <p className="text-xs text-white/40 mb-2">Ваш ответ (необязательно)</p>
          <textarea
            value={saved[task.id] ?? userAnswer}
            onChange={(e) => {
              setUserAnswer(e.target.value)
              saveAnswer()
            }}
            rows={5}
            placeholder="Запишите ход решения и ответ..."
            className="w-full rounded-xl bg-white/5 border border-white/20 px-4 py-3 text-sm text-white outline-none focus:border-[#6C5CE7] resize-y whitespace-pre-wrap break-words overflow-y-auto overflow-x-hidden"
          />
        </div>

        {!showSolution ? (
          <button
            onClick={() => setShowSolution(true)}
            className="w-full bg-[#6C5CE7] hover:bg-[#7D6FF0] transition px-6 py-3.5 rounded-xl font-medium text-base"
          >
            Показать эталонное решение
          </button>
        ) : (
          <div className="space-y-4">
            <div className="rounded-xl bg-[#51CF66]/15 border border-[#51CF66]/40 p-4">
              <p className="font-semibold mb-1">Эталонный ответ</p>
              <p className="text-white/80">{task.answer}</p>
            </div>

            <div className="rounded-xl bg-white/5 p-4">
              <p className="text-sm text-white/50 mb-2">Эталонное решение</p>
              <div
                className="text-sm text-white/80 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: task.solution }}
              />
            </div>

            <div className="rounded-xl bg-white/5 p-4">
              <p className="text-sm text-white/50 mb-2">Критерии оценивания</p>
              <p className="text-sm text-white/80 leading-relaxed">{task.criteria}</p>
            </div>

            <button
              onClick={() => setShowSolution(false)}
              className="w-full bg-white/5 hover:bg-white/10 transition px-6 py-3.5 rounded-xl font-medium text-base"
            >
              Скрыть решение
            </button>
          </div>
        )}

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
            disabled={index === tasks.length - 1}
            className="flex-1 px-4 py-3 rounded-xl bg-[#6C5CE7] hover:bg-[#7D6FF0] disabled:opacity-30 disabled:cursor-not-allowed transition text-sm font-medium"
          >
            Вперёд →
          </button>
        </div>
      </div>
    </div>
  )
}
