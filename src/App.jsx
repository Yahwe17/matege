import { useState, useEffect } from 'react'
import { TOPICS } from './topics.js'
import { TASKS } from './tasks.js'
import {
  loadProgress,
  topicStats,
  overallStats,
  weakTopic,
  daysUntilExam,
  setExamDate,
  loadExamResults,
} from './storage.js'
import Trainer from './Trainer.jsx'
import Diagnostic from './Diagnostic.jsx'
import Exam from './Exam.jsx'
import Mistakes from './Mistakes.jsx'
import Part2 from './Part2.jsx'

const SKIP_KEY = 'matege_diag_skipped'

function wrColor(pct) {
  if (pct >= 80) return 'text-[#51CF66]'
  if (pct >= 60) return 'text-[#FCC419]'
  return 'text-[#FF6B6B]'
}

function wrBarColor(pct) {
  if (pct >= 80) return 'bg-[#51CF66]'
  if (pct >= 60) return 'bg-[#FCC419]'
  return 'bg-[#FF6B6B]'
}

export default function App() {
  const [activeTopic, setActiveTopic] = useState(null)
  const [now, setNow] = useState(new Date())
  const [showDiag, setShowDiag] = useState(false)
  const [showExam, setShowExam] = useState(false)
  const [showMistakes, setShowMistakes] = useState(false)
  const [showPart2, setShowPart2] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const state = loadProgress()
  const overall = overallStats()
  const weak = weakTopic()
  const days = daysUntilExam(state.examDate)
  const hasAttempts = state.attempts.length > 0
  const examResults = loadExamResults()
  const lastExam = examResults[0]

  const lastAttemptByTask = {}
  for (const a of state.attempts) {
    lastAttemptByTask[a.taskId] = a.correct
  }
  const mistakeCount = TASKS.filter(
    (t) => lastAttemptByTask[t.id] === false
  ).length

  useEffect(() => {
    const skipped = typeof window !== 'undefined' && localStorage.getItem(SKIP_KEY)
    if (!hasAttempts && !skipped) setShowDiag(true)
  }, [hasAttempts])

  if (showDiag) {
    return (
      <Diagnostic
        onFinish={() => {
          setShowDiag(false)
          window.location.reload()
        }}
      />
    )
  }

  if (showExam) {
    return (
      <Exam
        onBack={() => {
          setShowExam(false)
          window.location.reload()
        }}
      />
    )
  }

  if (showMistakes) {
    return (
      <Mistakes
        onBack={() => {
          setShowMistakes(false)
          window.location.reload()
        }}
      />
    )
  }

  if (showPart2) {
    return (
      <Part2
        onBack={() => {
          setShowPart2(false)
          window.location.reload()
        }}
      />
    )
  }

  if (activeTopic) {
    return (
      <Trainer
        topicId={activeTopic}
        onBack={() => {
          setActiveTopic(null)
          window.location.reload()
        }}
      />
    )
  }

  const timeStr = now.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
  const dateStr = now.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="min-h-screen bg-[#0F1117] text-white p-4 sm:p-6">
      <div className="max-w-3xl mx-auto">
        <header className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-8 sm:mb-10">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">МатЕГЭ</h1>
            <span className="text-sm text-white/50">профиль · 2026</span>
          </div>
          <div className="sm:text-right">
            <p className="text-xl sm:text-2xl font-semibold tabular-nums">{timeStr}</p>
            <p className="text-xs text-white/40 capitalize">{dateStr}</p>
          </div>
        </header>

        {/* Дата экзамена */}
        <div className="mb-4 sm:mb-6 rounded-2xl bg-white/5 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="w-full sm:w-auto">
            <p className="text-sm text-white/50 mb-1">Дата экзамена</p>
            <input
              type="date"
              value={state.examDate || ''}
              onChange={(e) => {
                setExamDate(e.target.value)
                window.location.reload()
              }}
              className="bg-transparent border border-white/20 rounded-lg px-3 py-2 text-white w-full sm:w-auto"
            />
          </div>
          <div className="sm:text-right">
            <p className="text-sm text-white/50 mb-1">До экзамена</p>
            <p className="text-2xl sm:text-3xl font-bold">
              {days === null ? '—' : `${days} дн.`}
            </p>
          </div>
        </div>

        {/* Пробный экзамен */}
        <div className="mb-4 rounded-2xl bg-white/5 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm text-white/50 mb-1">Пробный экзамен (часть 1)</p>
            <p className="text-white/70 text-sm">
              12 заданий · 3 ч 55 мин
              {lastExam && (
                <>
                  {' · '}последний результат:{' '}
                  <span className="text-white font-semibold">
                    {lastExam.correct} / {lastExam.total}
                  </span>
                </>
              )}
            </p>
          </div>
          <button
            onClick={() => setShowExam(true)}
            className="w-full sm:w-auto bg-[#6C5CE7] hover:bg-[#7D6FF0] transition px-4 py-2.5 rounded-lg text-sm font-medium"
          >
            Начать экзамен →
          </button>
        </div>

        {/* Часть 2 */}
        <div className="mb-4 rounded-2xl bg-white/5 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm text-white/50 mb-1">Часть 2 (развёрнутые задания)</p>
            <p className="text-white/70 text-sm">
              Задания 13–19 · самопроверка по критериям
            </p>
          </div>
          <button
            onClick={() => setShowPart2(true)}
            className="w-full sm:w-auto bg-[#6C5CE7] hover:bg-[#7D6FF0] transition px-4 py-2.5 rounded-lg text-sm font-medium"
          >
            Открыть часть 2 →
          </button>
        </div>

        {/* Работа над ошибками */}
        <div className="mb-4 sm:mb-6 rounded-2xl bg-[#FF6B6B]/10 border border-[#FF6B6B]/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sm text-[#FFB3B3] mb-1">Работа над ошибками</p>
            <p className="text-white/70 text-sm">
              {mistakeCount > 0
                ? `Заданий с ошибкой: ${mistakeCount}`
                : 'Ошибок нет — так держать!'}
            </p>
          </div>
          <button
            onClick={() => setShowMistakes(true)}
            disabled={mistakeCount === 0}
            className="w-full sm:w-auto bg-[#FF6B6B] hover:bg-[#FF7F7F] disabled:opacity-30 disabled:cursor-not-allowed transition px-4 py-2.5 rounded-lg text-sm font-medium"
          >
            Прорешать →
          </button>
        </div>

        {/* История сдач */}
        {examResults.length > 0 && (
          <div className="mb-4 sm:mb-6 rounded-2xl bg-white/5 p-4 sm:p-5">
            <p className="text-sm text-white/50 mb-3">История сдач экзамена</p>
            <div className="space-y-2">
              {examResults.slice(0, 5).map((r, i) => {
                const d = new Date(r.date)
                const dateLabel = d.toLocaleDateString('ru-RU', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                })
                const timeLabel = d.toLocaleTimeString('ru-RU', {
                  hour: '2-digit',
                  minute: '2-digit',
                })
                return (
                  <div
                    key={i}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-white/60">
                      {dateLabel} · {timeLabel}
                    </span>
                    <span
                      className={`font-semibold ${
                        r.correct / r.total >= 0.7
                          ? 'text-[#51CF66]'
                          : r.correct / r.total >= 0.4
                          ? 'text-[#FCC419]'
                          : 'text-[#FF6B6B]'
                      }`}
                    >
                      {r.correct} / {r.total}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* WR + слабая тема */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div className="rounded-2xl bg-white/5 p-4 sm:p-5">
            <p className="text-sm text-white/50 mb-1">WR</p>
            <p className={`text-3xl sm:text-4xl font-bold ${wrColor(overall.pct)}`}>
              {overall.pct}%
            </p>
            <p className="text-xs text-white/50 mt-2">
              <span className="text-[#51CF66] font-semibold">{overall.correct}</span>
              {' / '}
              {overall.total}
              {' '}верных
            </p>
          </div>

          <div className="rounded-2xl bg-[#6C5CE7]/15 border border-[#6C5CE7]/40 p-4 sm:p-5">
            <p className="text-sm text-[#A29BFE] mb-1">Слабая тема</p>
            {hasAttempts && weak ? (
              <>
                <p className="text-lg font-semibold mb-1">
                  Задание {weak.examNumber}
                </p>
                <p className="text-white/70 text-sm mb-3">{weak.name}</p>
                <button
                  onClick={() => setActiveTopic(weak.id)}
                  className="w-full sm:w-auto bg-[#6C5CE7] hover:bg-[#7D6FF0] transition px-4 py-2 rounded-lg text-sm font-medium"
                >
                  Тренировать →
                </button>
              </>
            ) : (
              <p className="text-white/70 text-sm">
                Начните решать задания — здесь появится рекомендация
              </p>
            )}
          </div>
        </div>

        {/* WR по темам */}
        <div>
          <div className="flex flex-col sm:flex-row sm:justify-between gap-1 text-sm text-white/50 mb-3">
            <span>WR по темам · нажмите на тему, чтобы решать</span>
            <span>серия: {state.streakDays} дн.</span>
          </div>
          <div className="space-y-1">
            {TOPICS.map((t) => {
              const st = topicStats(t.id)
              const wrong = st.total - st.correct
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTopic(t.id)}
                  className="w-full flex items-center gap-2 sm:gap-3 py-2 rounded-lg hover:bg-white/5 transition text-left"
                >
                  <span className="w-7 sm:w-8 text-right text-white/40 text-sm">
                    {t.examNumber}
                  </span>
                  <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${wrBarColor(st.pct)}`}
                      style={{ width: `${st.pct}%` }}
                    />
                  </div>
                  <span className={`w-12 text-right text-sm font-medium ${wrColor(st.pct)}`}>
                    {st.pct}%
                  </span>
                  <span className="w-14 text-right text-xs">
                    <span className="text-[#51CF66]">{st.correct}</span>
                    <span className="text-white/30">/</span>
                    <span className="text-[#FF6B6B]">{wrong}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-8 text-center pb-6">
          <button
            onClick={() => setShowDiag(true)}
            className="text-sm text-white/50 hover:text-white underline underline-offset-4 py-2"
          >
            Пройти диагностику заново
          </button>
        </div>
      </div>
    </div>
  )
}
