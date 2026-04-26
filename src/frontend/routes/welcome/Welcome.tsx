import Button from '@mui/material/Button'
import { useNavigate } from 'react-router-dom'

import styles from './welcome.module.scss'


export const Welcome = () => {

const navigate = useNavigate()

const handleClick = ():void => {
    navigate('/app')
}

  return (
    <div className={styles.wrapper}>
      <h1>Welcome on stat app</h1>
      <Button variant='outlined' onClick={handleClick}>Start game</Button>
    </div>
  )
}
