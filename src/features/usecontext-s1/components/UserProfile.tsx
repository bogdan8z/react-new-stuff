import { useState, useEffect } from 'react';

import { Spinner } from './Spinner.tsx';
import { Profile } from './Profile.tsx';
import { getUser } from '../services/users.ts';

export function UserProfile( {id} : string) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {        
        getUser(id)
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
    }, [id]);

    if (loading) 
    return (
        <Spinner />
    );
    return (
        <Profile user={user} />
    );
}
