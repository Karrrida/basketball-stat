import Button from '@mui/material/Button'
import { useNavigate } from 'react-router-dom'

import { useScore } from '../../store/score'
import styles from './welcome.module.scss'


export const Welcome = () => {

const navigate = useNavigate()
const score = useScore((state)=> state.score)
console.log(navigate);


const increaseScore = useScore((state) => state.increaseScore)

const handleClick = ():void => {
    navigate('/app')
}

  return (
    <div className={styles.wrapper}>
      <h1>Welcome on stat app</h1>
      <div>score: {score}</div>
      <Button variant='outlined' onClick={handleClick}>Start game</Button>
      <Button variant='outlined' onClick={increaseScore}>Score incr</Button>
    </div>
  )
}
