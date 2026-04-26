// eslint-disable-next-line import/no-unresolved
import { GameEvent } from 'src/frontend/store/score'

import styles from './event.module.scss'

type Props = {
 events: GameEvent[]
}

export const EventLog = (props: Props) => {    
   
  return (
    <div>
      {props.events && props.events.map((evt) => (
        <div className={styles.wrapper} key={evt.createdAt}>
          <span className={styles.eventId}>ID: {evt.id}</span>
          <span className={styles.eventTime}>Time: {evt.createdAt}</span>
          <span className={styles.eventTeam}>Team: {evt.team}</span>
          <span className={styles.eventPoints}>Points: {evt.points}</span>
          <span className={styles.eventPoints}>ShootType: {evt.shootType}</span>
        </div>
      ))}
    </div>
  )
}
