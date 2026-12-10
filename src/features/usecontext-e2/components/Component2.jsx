import {useContext} from 'react';
import {UserContext} from '../context/UserContext.jsx';
import Component3 from './Component3.jsx';

export default function Component2() {
    const userData = useContext(UserContext);

    return(
        <div>
        <h2>Component2 - Hello {userData}!</h2>
        <Component3  />
        </div>
    )
}