import type { User } from '../types/User.ts';

const users: User[] = [
  {
    id: 1,
    name: "John Doe",
    username: "johndoe",
    email: "john@example.com",
  },
  {
    id: 2,
    name: "Jane Smith",
    username: "janesmith",
    email: "jane@example.com",
  },
];

export function getUser(id: number | string): Promise<User> {
   
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find((u) => u.id === Number(id));
console.log(user);
      if (user) resolve(user);
      else reject(new Error("User not found"));
    }, 1000); // Simulate API delay
  });
}
