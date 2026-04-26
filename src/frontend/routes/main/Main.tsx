import { useMemo } from 'react'
// eslint-disable-next-line import/no-unresolved
import { useScore } from 'src/frontend/store/score'
import { Button } from '@mui/material'

// eslint-disable-next-line import/no-unresolved
import { EventLog } from 'src/frontend/components/EventLogUI/EventLog'

import styles from './main.module.scss'

export const Main = () => {
  const events = useScore((state) => state.events)
  const addEvent = useScore((state) => state.addEvent)
  const undo = useScore((state) => state.undo)

  const { A, B } = useMemo(() => {
    return events.reduce(
      (acc, e) => {
        if (e.team === 'A') acc.A += e.points
        if (e.team === 'B') acc.B += e.points
        return acc
      },
      { A: 0, B: 0 },
    )
  }, [events])

  return (
    <div className={styles.wrapper}>
      <h1>The game</h1>
      <div className={styles.gameboard}>
        <span>Team A</span>
        <span>vs</span>
        <span>Team B</span>
      </div>
      <div className={styles.score}>
        <span className={styles.scoreText}>Total score teamA: {A}</span>
        <span className={styles.scoreText}>Total score teamB: {B}</span>
      </div>
      <div>
        <Button onClick={() => addEvent({ team: 'A', shootType: '3pt', points: 3 })}>
          Add score A
        </Button>
        <Button onClick={() => addEvent({ team: 'B', shootType: 'free', points: 1 })}>
          Add score B
        </Button>
        <Button onClick={undo}>Undo</Button>
      </div>
      <div className={styles.evtLog}>
        {events.length ? <EventLog events={events}/> : null}
      </div>
    </div>
  )
}
