import {useContext} from 'react';
import {UserContext} from '../context/UserContext.jsx'

export default function Component3() {
    const userData = useContext(UserContext);
    
    return(
        <div>
        <h3>Component3 - Hello {userData}!</h3>
        </div>
    )
}