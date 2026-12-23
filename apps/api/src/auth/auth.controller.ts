import { Body, Controller, Get, Headers, Post, UnauthorizedException } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller("api/auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post("login")
  login(@Body() body: { username: string; password: string; role?: string }) {
    return this.auth.login(body.username, body.password, body.role);
  }

  @Get("me")
  me(@Headers("authorization") authHeader?: string) {
    const payload = this.auth.verifyToken(authHeader);
    if (!payload) throw new UnauthorizedException("Phiên đăng nhập hết hạn hoặc không hợp lệ.");
    return { user: payload };
  }
}
