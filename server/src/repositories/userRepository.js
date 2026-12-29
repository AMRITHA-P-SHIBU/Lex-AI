import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const repositoryDir = path.dirname(fileURLToPath(import.meta.url));
const dataFile = path.resolve(repositoryDir, '../../data/users.json');

function readUsers() {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, '[]\n', 'utf8');
  }
  return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
}

function writeUsers(users) {
  fs.mkdirSync(path.dirname(dataFile), { recursive: true });
  fs.writeFileSync(dataFile, `${JSON.stringify(users, null, 2)}\n`, 'utf8');
}

export default {
  async findByEmail(email) {
    const normalizedEmail = String(email).trim().toLowerCase();
    return readUsers().find((user) => user.email.toLowerCase() === normalizedEmail) || null;
  },

  async findById(id) {
    return readUsers().find((user) => user.id === id) || null;
  },

  async create(user) {
    const users = readUsers();
    const created = { id: randomUUID(), ...user };
    users.push(created);
    writeUsers(users);
    return created;
  },

  async update(id, updates) {
    const users = readUsers();
    const index = users.findIndex((user) => user.id === id);
    if (index < 0) return null;
    users[index] = { ...users[index], ...updates };
    writeUsers(users);
    return users[index];
  },

  async list({ role, status } = {}) {
    return readUsers().filter(
      (user) =>
        (!role || user.role === role) &&
        (!status || status === 'all' || user.status === status)
    );
  },
};
