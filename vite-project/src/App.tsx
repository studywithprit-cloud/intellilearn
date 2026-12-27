import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

const storageKey = 'intellilearn:binary-search:v1'
const topics = ['Read', 'Walk through', 'Check understanding']
const values = [3, 8, 12, 17, 23, 31, 42]
const targets = [...values, 20]
function traceFor(target: number) {
  const steps = []
  let low = 0
  let high = values.length - 1
  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    const value = values[mid]
    const right = value < target
    const end = right ? mid + 1 > high : mid - 1 < low
    const detail = value === target
      ? target + ' matches at index ' + mid + '.'
      : value + (right ? ' is smaller than ' : ' is larger than ') + target +
        (end ? '. No values remain. The target is absent.' : right ? '. Keep the right half.' : '. Keep the left half.')
    steps.push({ low, high, mid, detail })
    if (value === target) break
    if (right) low = mid + 1
    else high = mid - 1
  }
  return steps
}
const answers = [
  { label: 'Keep the left half', feedback: 'A larger target cannot be to the left of a smaller midpoint in a sorted list.' },
  { label: 'Keep the right half', feedback: 'Correct. In ascending order, a larger target can only be to the right of the midpoint.' },
  { label: 'Start again from the first item', feedback: 'The midpoint comparison already rules out part of the list. Use that information.' },
]

type Progress = { target?: number; stage: number; step: number; passed: boolean }
const initial: Progress = { stage: 0, step: 0, passed: false }

function restoreProgress(): Progress {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    const target = targets.includes(saved?.target) ? saved.target : 23
    if (saved && Number.isInteger(saved.stage) && saved.stage >= 0 && saved.stage < topics.length &&
      Number.isInteger(saved.step) && saved.step >= 0 && saved.step < traceFor(target).length &&
      typeof saved.passed === 'boolean') {
      return { target, stage: saved.stage, step: saved.step, passed: saved.passed }
    }
  } catch {
    // The lesson also works with storage disabled or stale data.
  }
  return initial
}

export default function App() {
  const [progress, setProgress] = useState(restoreProgress)
  const [saved, setSaved] = useState(true)
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const focusHeading = useRef(false)
  const { stage, step, passed } = progress
  const target = progress.target ?? 23
  const trace = traceFor(target)
  const segment = trace[step]

  useEffect(() => {
    if (focusHeading.current) {
      heading.current?.focus()
      focusHeading.current = false
    }
  }, [stage])

  function update(next: Progress) {
    setProgress(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      setSaved(true)
    } catch {
      setSaved(false)
    }
  }

  function goTo(next: number) {
    focusHeading.current = true
    update({ ...progress, stage: next })
  }

  function grade(event: FormEvent) {
    event.preventDefault()
    if (selected === null) {
      setFeedback('Choose an answer first.')
      return
    }
    setFeedback(answers[selected].feedback)
    if (selected === 1) update({ ...progress, passed: true })
  }

  return (
    <main className="course">
      <header>
        <p className="brand">IntelliLearn</p>
        <h1>Binary search</h1>
        <p>Find a value by cutting a sorted list in half at each step.</p>
      </header>

      <ol className="stages" aria-label="Lesson sections">
        {topics.map((topic, index) => (
          <li key={topic} aria-current={index === stage ? 'step' : undefined}>{topic}</li>
        ))}
      </ol>
      <p className="saved" role="status">
        {passed ? 'Lesson complete.' : 'Lesson in progress.'}{' '}
        {saved ? 'Progress stays in this browser.' : 'Storage is unavailable. Progress lasts until you close or reload this page.'}
      </p>

      <section className="lesson" aria-labelledby="lesson-heading">
        <h2 id="lesson-heading" ref={heading} tabIndex={-1}>{topics[stage]}</h2>
        {stage === 0 && (
          <>
            <p>Binary search works on a list in order. Check the middle value. If it matches, the search is done. Otherwise, its position tells you which half can still contain the target.</p>
            <p>Repeat with the remaining half. If the search range becomes empty, the target is absent. The number of checks grows logarithmically with the list size.</p>
            <button type="button" onClick={() => goTo(1)}>Try a walkthrough</button>
          </>
        )}
        {stage === 1 && (
          <>
            <label>Search target <select value={target} onChange={e => update({ ...progress, target: Number(e.target.value), step: 0 })}>
              {targets.map(n => <option key={n} value={n}>{n}</option>)}
            </select></label>
            <p>Find <strong>{target}</strong> in the sorted list. The outlined cell is the current midpoint.</p>
            <ol className="values" aria-label="Sorted values">
              {values.map((value, index) => (
                <li key={value} className={index === segment.mid ? 'mid' : index < segment.low || index > segment.high ? 'excluded' : ''}>
                  <b>{value}</b>
                  <small>{index === segment.mid ? 'Checked' : index < segment.low || index > segment.high ? 'Ruled out' : 'Possible'}</small>
                </li>
              ))}
            </ol>
            <button type="button" className="secondary" disabled={!step}
              onClick={() => update({ ...progress, step: 0 })}>Restart search</button>
            <p role="status">Check {step + 1} of {trace.length}. {segment.detail}</p>
            <div className="actions">
              <button type="button" className="secondary" onClick={() => step === 0 ? goTo(0) : update({ ...progress, step: step - 1 })}>Back</button>
              {step === trace.length - 1
                ? <button type="button" onClick={() => goTo(2)}>Take the quiz</button>
                : <button type="button" onClick={() => update({ ...progress, step: step + 1 })}>Next check</button>}
            </div>
          </>
        )}
        {stage === 2 && (
          <>
            {passed
              ? <p role="status">{answers[1].feedback} You completed the lesson.</p>
              : (
                <form onSubmit={grade}>
                  <fieldset>
                    <legend>The midpoint is 12 and the target is 30. What comes next?</legend>
                    {answers.map(({ label }, index) => (
                      <label key={label}>
                        <input type="radio" name="answer" checked={selected === index} onChange={() => { setSelected(index); setFeedback('') }} />
                        {label}
                      </label>
                    ))}
                  </fieldset>
                  {feedback && <p role="status">{feedback}</p>}
                  <button type="submit">Check answer</button>
                </form>
              )}
            <button type="button" className="secondary review" onClick={() => goTo(1)}>Review the walkthrough</button>
          </>
        )}
      </section>
    </main>
  )
}
