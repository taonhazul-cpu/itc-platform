import { Body, Controller, Get, Headers, Post, Query, UnauthorizedException } from "@nestjs/common";
import { DkhpService } from "./dkhp.service";

@Controller("api/dkhp")
export class DkhpController {
  constructor(private readonly dkhp: DkhpService) {}

  @Post("login")
  login(@Body() body: { username: string; password: string; role?: string }) {
    return this.dkhp.loginToDkhp(body.username, body.password, body.role);
  }

  @Get("session")
  session(@Headers("authorization") authHeader?: string) {
    const sess = this.dkhp.getSession(authHeader);
    if (!sess) {
      throw new UnauthorizedException("Phiên đăng nhập ĐKHP không hợp lệ hoặc đã hết hạn.");
    }
    return sess;
  }

  @Get("page")
  getPage(@Headers("authorization") authHeader: string | undefined, @Query("url") url: string) {
    return this.dkhp.fetchPortalPage(authHeader, url);
  }
}
