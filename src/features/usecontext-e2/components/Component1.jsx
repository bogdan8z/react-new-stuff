import {useState} from 'react';
import Component2 from './Component2.jsx';
import {UserContext} from '../context/UserContext.jsx';

export  function Component1() {
    const [user, setUser] = useState('my user');
    
    return(
        <div>
        <input type="text" value={user} onChange={(e) => setUser(e.target.value)} />
        <UserContext value={user}>
            <h1>Component1 - Hello {user}!</h1>
            <Component2/>
        </UserContext>
        </div>
    )
}