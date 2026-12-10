import type {User} from '../types/User.ts'

export function Profile(user: User) {
  if (!user) {
    return (
        <p>User not found.</p>
    );
  }
console.log(user);
  return (
    <div className="profile">
      <h2>{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Username:</strong> {user.username}</p>

     
    </div>
  );
}
