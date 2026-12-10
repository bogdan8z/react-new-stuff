import {useContext} from 'react'
import {LevelContext} from '../context/LevelContext.jsx'

export default function Section( {children }) {
    const level = useContext(LevelContext)
 
  return (
    <section className='section'>
        <LevelContext value={level + 1}>
            <p>Level: {level}</p>
            {children}
        </LevelContext>
    </section>
  );
}