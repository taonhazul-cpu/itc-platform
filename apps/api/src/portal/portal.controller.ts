import { Body, Controller, Get, NotFoundException, Param, Post, Query } from "@nestjs/common";
import { PrismaService } from "../prisma.service";

@Controller("api")
export class PortalController {
  constructor(private readonly prisma: PrismaService) {}

  @Get("health")
  health() {
    return { ok: true, service: "itc-platform-api", timestamp: new Date().toISOString() };
  }

  @Get("programs")
  async getPrograms(@Query("level") level?: string, @Query("group") group?: string) {
    return this.prisma.program.findMany({
      where: {
        ...(level ? { level } : {}),
        ...(group && group !== "ALL" ? { group } : {})
      },
      orderBy: { id: "asc" }
    });
  }

  @Get("articles")
  async getArticles(@Query("type") type?: string, @Query("category") category?: string) {
    return this.prisma.article.findMany({
      where: {
        ...(type ? { type } : {}),
        ...(category ? { category } : {})
      },
      orderBy: { id: "asc" }
    });
  }

  @Get("articles/:slug")
  async getArticle(@Param("slug") slug: string) {
    const article = await this.prisma.article.findUnique({ where: { slug } });
    if (!article) throw new NotFoundException("Không tìm thấy bài viết.");
    return article;
  }

  @Get("students/:msv")
  async getStudent(@Param("msv") msv: string) {
    const student = await this.prisma.student.findUnique({
      where: { msv: msv.trim().toUpperCase() },
      include: { grades: true, tuitions: true }
    });
    if (!student) throw new NotFoundException(`Không tìm thấy sinh viên ${msv}.`);
    return student;
  }

  @Get("diplomas/:soHieu")
  async getDiploma(@Param("soHieu") soHieu: string) {
    const diploma = await this.prisma.diploma.findUnique({
      where: { soHieu: soHieu.trim().toUpperCase() }
    });
    if (!diploma) throw new NotFoundException(`Không tìm thấy văn bằng ${soHieu}.`);
    return diploma;
  }

  @Post("admissions")
  async createAdmission(
    @Body() body: { fullName: string; phone: string; email?: string; programCode: string; method: string; note?: string }
  ) {
    const created = await this.prisma.admissionApplication.create({
      data: {
        fullName: body.fullName,
        phone: body.phone,
        email: body.email || null,
        programCode: body.programCode,
        method: body.method,
        note: body.note || null
      }
    });
    return { message: "Đăng ký xét tuyển thành công!", application: created };
  }
}
