import { TASKS } from './tasks.js'
import { TOPICS } from './topics.js'

const KEY = 'matege_progress_v1'
const EXAM_KEY = 'matege_exams_v1'

const defaultState = {
  attempts: [],
  streakDays: 0,
  lastActive: '',
  examDate: '',
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState }
  } catch {
    return { ...defaultState }
  }
}

export function saveProgress(state) {
  localStorage.setItem(KEY, JSON.stringify(state))
}

export function recordAttempt(taskId, correct) {
  const s = loadProgress()
  const today = new Date().toISOString().slice(0, 10)

  s.attempts.push({ taskId, correct, at: Date.now() })

  if (s.lastActive !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
    s.streakDays = s.lastActive === yesterday ? s.streakDays + 1 : 1
    s.lastActive = today
  }

  saveProgress(s)
  return s
}

export function setExamDate(date) {
  const s = loadProgress()
  s.examDate = date
  saveProgress(s)
  return s
}

export function daysUntilExam(examDate) {
  if (!examDate) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const exam = new Date(examDate)
  exam.setHours(0, 0, 0, 0)
  const diff = Math.ceil((exam - today) / 86400000)
  return diff >= 0 ? diff : 0
}

// Статистика по теме: { pct, correct, total }
export function topicStats(topicId) {
  const s = loadProgress()
  const ids = TASKS.filter((t) => t.topicId === topicId).map((t) => t.id)
  const relevant = s.attempts.filter((a) => ids.includes(a.taskId))
  const total = relevant.length
  const correct = relevant.filter((a) => a.correct).length
  const pct = total ? Math.round((correct / total) * 100) : 0
  return { pct, correct, total }
}

export function overallStats() {
  let correct = 0
  let total = 0
  for (const t of TOPICS) {
    const st = topicStats(t.id)
    correct += st.correct
    total += st.total
  }
  const pct = total ? Math.round((correct / total) * 100) : 0
  return { pct, correct, total }
}

// Совместимость (только процент)
export function topicMastery(topicId) {
  return topicStats(topicId).pct
}

export function overallMastery() {
  return overallStats().pct
}

export function weakTopic() {
  const withData = TOPICS
    .map((t) => ({ topic: t, pct: topicStats(t.id).pct }))
    .filter((x) => x.pct < 100)
  if (!withData.length) return null
  withData.sort((a, b) => a.pct - b.pct)
  return withData[0].topic
}

export function saveExamResult(result) {
  try {
    const raw = localStorage.getItem(EXAM_KEY)
    const list = raw ? JSON.parse(raw) : []
    list.unshift(result)
    localStorage.setItem(EXAM_KEY, JSON.stringify(list.slice(0, 10)))
  } catch {
    // ignore
  }
}

export function loadExamResults() {
  try {
    const raw = localStorage.getItem(EXAM_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}
