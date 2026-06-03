import bcrypt from "bcryptjs";
import { users } from "./data-store.js";
import { AppError } from "../utils/errors.js";
import { signAccessToken } from "../utils/tokens.js";
import type { Role, User } from "../types/domain.js";

export class AuthService {
  async register(input: {
    name: string;
    email: string;
    password: string;
    role: Role;
    department: string;
    year: number;
  }) {
    const existing = users.find((user) => user.email.toLowerCase() === input.email.toLowerCase());
    if (existing) throw new AppError(409, "An account with this email already exists", "EMAIL_EXISTS");

    const user: User = {
      id: crypto.randomUUID(),
      name: input.name,
      email: input.email.toLowerCase(),
      passwordHash: await bcrypt.hash(input.password, 12),
      role: input.role,
      department: input.department,
      year: input.year,
      createdAt: new Date().toISOString()
    };

    users.push(user);
    const token = signAccessToken({ id: user.id, role: user.role, email: user.email });
    return { token, user: this.safeUser(user) };
  }

  async login(email: string, password: string) {
    const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase());
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new AppError(401, "Invalid email or password", "INVALID_CREDENTIALS");
    }

    const token = signAccessToken({ id: user.id, role: user.role, email: user.email });
    return { token, user: this.safeUser(user) };
  }

  private safeUser(user: User) {
    const { passwordHash: _passwordHash, ...safe } = user;
    return safe;
  }
}
