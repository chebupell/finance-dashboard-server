import { get } from 'node:https';

export interface User {
  id: string;
  login: string;
  password: string;
  email: string;
}

const users: User[] = [];

export function createUser(user: User): void {
  users.push(user);
}

export function getUsers(): User[] {
  return users;
}

export function getUserById(id: string): User | undefined {
  return users.find((user) => user.id === id);
}

export function updateUser(id: string, user: User): void {
  const index = users.findIndex((u) => u.id === id);
  if (index !== -1) {
    users[index] = user;
  }
}

export function deleteUser(id: string): void {
  const index = users.findIndex((u) => u.id === id);
  if (index !== -1) {
    users.splice(index, 1);
  }
}
