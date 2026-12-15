import { useState } from 'react'
import { useTimer } from 'react-timer-hook'
import styles from './KitchenTimer.module.css'

const PRESETS = [1, 5, 10, 15] // minutes

const inSeconds = (seconds) => new Date(Date.now() + seconds * 1000)
const pad = (number) => String(number).padStart(2, '0')

export default function KitchenTimer() {
  const [duration, setDuration] = useState(5)
  const [started, setStarted] = useState(false)
  const [finished, setFinished] = useState(false)

  // useTimer is from the react-timer-hook library. It clears its interval itself.
  const { totalSeconds, isRunning, pause, resume, restart } = useTimer({
    expiryTimestamp: inSeconds(duration * 60),
    autoStart: false,
    onExpire: () => {
      setStarted(false)
      setFinished(true)
    },
  })

  function reset(minutes) {
    setDuration(minutes)
    setStarted(false)
    setFinished(false)
    restart(inSeconds(minutes * 60), false)
  }

  function handleStartPause() {
    if (isRunning) {
      pause()
    } else if (started) {
      resume()
    } else {
      setStarted(true)
      setFinished(false)
      restart(inSeconds(duration * 60), true)
    }
  }

  const secondsLeft = started ? totalSeconds : duration * 60
  const time = `${pad(Math.floor(secondsLeft / 60))}:${pad(secondsLeft % 60)}`

  return (
    <section className={styles.timer} aria-labelledby="timer-title">
      <h2 id="timer-title">Kitchen timer</h2>
      <p className={styles.time} role="timer">
        {finished ? '00:00' : time}
      </p>

      <div className={styles.row} role="group" aria-label="Duration">
        {PRESETS.map((minutes) => (
          <button
            key={minutes}
            type="button"
            className={styles.button}
            aria-pressed={duration === minutes}
            onClick={() => reset(minutes)}
          >
            {minutes} min
          </button>
        ))}
      </div>

      <div className={styles.row}>
        <button type="button" className={styles.button} onClick={handleStartPause}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button type="button" className={styles.button} onClick={() => reset(duration)}>
          Reset
        </button>
      </div>

      {/* The area is always in the page, so screen readers announce the text. */}
      <p role="status" className={styles.status}>
        {finished ? 'Time is up!' : ''}
      </p>
    </section>
  )
}
