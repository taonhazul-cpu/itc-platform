import { Injectable, UnauthorizedException } from "@nestjs/common";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { PrismaService } from "../prisma.service";

const JWT_SECRET = process.env.JWT_SECRET || "itc-platform-secret-key-2026";

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async login(username: string, password: string, role?: string) {
    const cleanUser = (username || "").trim().toUpperCase();
    const user = await this.prisma.user.findUnique({ where: { username: cleanUser } });
    if (!user) {
      throw new UnauthorizedException("Tài khoản không tồn tại.");
    }
    if (role && user.role !== role) {
      throw new UnauthorizedException(`Tài khoản này thuộc vai trò ${user.role}.`);
    }
    const valid = await bcrypt.compare(password || "", user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException("Mật khẩu không chính xác.");
    }
    const token = jwt.sign(
      { sub: user.id, username: user.username, role: user.role, fullName: user.fullName },
      JWT_SECRET,
      { expiresIn: "7d" }
    );
    return {
      accessToken: token,
      user: {
        username: user.username,
        role: user.role,
        fullName: user.fullName,
        email: user.email
      }
    };
  }

  verifyToken(authHeader?: string) {
    if (!authHeader?.startsWith("Bearer ")) return null;
    try {
      return jwt.verify(authHeader.slice(7), JWT_SECRET) as unknown as {
        sub: number;
        username: string;
        role: string;
        fullName: string;
      };
    } catch {
      return null;
    }
  }
}
