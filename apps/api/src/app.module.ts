import { Module } from "@nestjs/common";
import { PrismaService } from "./prisma.service";
import { AuthService } from "./auth/auth.service";
import { AuthController } from "./auth/auth.controller";
import { PortalController } from "./portal/portal.controller";
import { DkhpService } from "./dkhp/dkhp.service";
import { DkhpController } from "./dkhp/dkhp.controller";

@Module({
  controllers: [AuthController, PortalController, DkhpController],
  providers: [PrismaService, AuthService, DkhpService]
})
export class AppModule {}
