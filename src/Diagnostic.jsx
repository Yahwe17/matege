import { useState } from 'react'
import { TASKS } from './tasks.js'
import { TOPICS } from './topics.js'
import { recordAttempt } from './storage.js'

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
    recordAttempt(task
