import { Injectable, UnauthorizedException } from "@nestjs/common";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const JWT_SECRET = process.env.JWT_SECRET || "itc-platform-secret-key-2026";
const DKHP_BASE = "https://dkhp.itc.edu.vn";

export interface DkhpMenuLink {
  label: string;
  href: string;
}

export interface DkhpStudentProfile {
  msv?: string;
  hoTen?: string;
  lop?: string;
  ngaySinh?: string;
  noiSinh?: string;
  loaiDaoTao?: string;
  bacDaoTao?: string;
  nganh?: string;
}

export interface DkhpSyncedData {
  source: "dkhp.itc.edu.vn";
  greeting: string;
  currentUrl: string;
  menuLinks: DkhpMenuLink[];
  studentProfile: DkhpStudentProfile | null;
}

interface StoredSession {
  username: string;
  role: string;
  fullName: string;
  cookies: Map<string, string>;
  syncedData: DkhpSyncedData;
  createdAt: number;
}

@Injectable()
export class DkhpService {
  private readonly sessions = new Map<string, StoredSession>();

  private mergeCookies(jar: Map<string, string>, res: Response) {
    const setCookies = typeof res.headers.getSetCookie === "function" ? res.headers.getSetCookie() : [];
    for (const raw of setCookies) {
      const firstPart = raw.split(";")[0];
      const eqIdx = firstPart.indexOf("=");
      if (eqIdx > 0) {
        const name = firstPart.slice(0, eqIdx).trim();
        const val = firstPart.slice(eqIdx + 1).trim();
        jar.set(name, val);
      }
    }
  }

  private cookieHeader(jar: Map<string, string>): string {
    return Array.from(jar.entries())
      .map(([k, v]) => `${k}=${v}`)
      .join("; ");
  }

  private extractHiddenInputs(html: string): Record<string, string> {
    const result: Record<string, string> = {};
    const inputRegex = /<input\b[^>]*type=["']hidden["'][^>]*>/gi;
    const matches = html.match(inputRegex) || [];
    for (const tag of matches) {
      const nameMatch = tag.match(/\bname=["']([^"']+)["']/i);
      const valMatch = tag.match(/\bvalue=["']([^"']*)["']/i);
      if (nameMatch) {
        result[nameMatch[1]] = valMatch ? valMatch[1] : "";
      }
    }
    return result;
  }

  private stripTags(html: string): string {
    return html
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/\s+/g, " ")
      .trim();
  }

  private extractById(html: string, id: string): string {
    const re = new RegExp(`id=["']${id}["'][^>]*>([\\s\\S]*?)<\\/span>`, "i");
    const m = html.match(re);
    return m ? this.stripTags(m[1]) : "";
  }

  private extractGreeting(html: string): string {
    const m = html.match(/Xin chào\s*:?\s*([^<\r\n]+)/i);
    if (m) return this.stripTags(m[1]);
    const topcon = html.match(/class=["']topcondiv2["'][^>]*>([\s\S]*?)<\/div>/i);
    return topcon ? this.stripTags(topcon[1]) : "";
  }

  private extractMenuLinks(html: string): DkhpMenuLink[] {
    const menuMatch = html.match(/<ul[^>]*id=["']menu["'][^>]*>([\s\S]*?)<\/ul>\s*<\/div>/i);
    const scope = menuMatch ? menuMatch[1] : html;
    const links: DkhpMenuLink[] = [];
    const seen = new Set<string>();
    const aRegex = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
    let m: RegExpExecArray | null;
    while ((m = aRegex.exec(scope)) !== null) {
      const href = m[1].trim();
      const label = this.stripTags(m[2]);
      if (!label || href.startsWith("javascript:") || href === "#") continue;
      const fullHref = href.startsWith("http") ? href : `${DKHP_BASE}/${href.replace(/^\/+/, "")}`;
      const key = `${label}|${fullHref}`;
      if (!seen.has(key)) {
        seen.add(key);
        links.push({ label, href: fullHref });
      }
      if (links.length >= 20) break;
    }
    return links;
  }

  private async fetchWithCookies(url: string, jar: Map<string, string>, init?: RequestInit) {
    let currentUrl = url;
    let res = await fetch(currentUrl, {
      ...init,
      redirect: "manual",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        Cookie: this.cookieHeader(jar),
        ...(init?.headers || {})
      }
    });
    this.mergeCookies(jar, res);

    for (let hop = 0; hop < 4 && res.status >= 300 && res.status < 400; hop++) {
      const loc = res.headers.get("location");
      if (!loc) break;
      currentUrl = loc.startsWith("http") ? loc : new URL(loc, currentUrl).toString();
      res = await fetch(currentUrl, {
        method: "GET",
        redirect: "manual",
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          Cookie: this.cookieHeader(jar)
        }
      });
      this.mergeCookies(jar, res);
    }

    const html = await res.text();
    return { html, finalUrl: currentUrl, status: res.status };
  }

  async loginToDkhp(username: string, password: string, role = "SinhVien") {
    const cleanUser = (username || "").trim();
    if (!cleanUser || !password) {
      throw new UnauthorizedException("Vui lòng nhập đầy đủ Tài khoản và Mật khẩu.");
    }

    const jar = new Map<string, string>();

    // 1. GET Default.aspx to obtain ASP.NET_SessionId + __VIEWSTATE + __EVENTVALIDATION
    const initPage = await this.fetchWithCookies(`${DKHP_BASE}/Default.aspx`, jar);
    const hiddens = this.extractHiddenInputs(initPage.html);

    // 2. POST login form to dkhp.itc.edu.vn/Default.aspx
    const form = new URLSearchParams();
    for (const [k, v] of Object.entries(hiddens)) {
      form.set(k, v);
    }
    form.set("ctl00$txttaikhoan", cleanUser);
    form.set("ctl00$txtmatkhau", password);
    form.set("ctl00$dropvaitro", role === "GiaoVien" ? "GiaoVien" : "SinhVien");
    form.set("ctl00$btndangnhap", "Đăng nhập");

    const loginRes = await this.fetchWithCookies(`${DKHP_BASE}/Default.aspx`, jar, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Referer: `${DKHP_BASE}/Default.aspx`,
        Origin: DKHP_BASE
      },
      body: form.toString()
    });

    const greeting = this.extractGreeting(loginRes.html);
    const isGuest = !greeting || /khách/i.test(greeting);
    const hasLoginBtn = /id=["']btndangnhap["']/i.test(loginRes.html) && !/đăng xuất|thoát/i.test(loginRes.html);

    // Check inline error alert or lblThongBao if still guest
    if (isGuest && hasLoginBtn) {
      const alertMatch = loginRes.html.match(/alert\(['"]([^'"]+)['"]\)/i);
      const errMsg = alertMatch?.[1] || "Sai tài khoản, mật khẩu hoặc vai trò trên dkhp.itc.edu.vn.";
      throw new UnauthorizedException(errMsg);
    }

    // 3. Try fetching TraCuuThongTin.aspx with the authenticated cookie jar to sync student profile
    let studentProfile: DkhpStudentProfile | null = null;
    try {
      const profilePage = await this.fetchWithCookies(`${DKHP_BASE}/TraCuuThongTin.aspx`, jar);
      const msv = this.extractById(profilePage.html, "ctl00_ContentPlaceHolder1_lblMaSinhVien") || this.extractById(profilePage.html, "lblMaSinhVien");
      const hoTen = this.extractById(profilePage.html, "ctl00_ContentPlaceHolder1_lblHoTen") || this.extractById(profilePage.html, "lblHoTen");
      if (msv || hoTen) {
        studentProfile = {
          msv: msv || cleanUser,
          hoTen: hoTen || greeting,
          lop: this.extractById(profilePage.html, "ctl00_ContentPlaceHolder1_lblLopHoc") || this.extractById(profilePage.html, "lblLopHoc"),
          ngaySinh: this.extractById(profilePage.html, "ctl00_ContentPlaceHolder1_lblNgaySinh") || this.extractById(profilePage.html, "lblNgaySinh"),
          noiSinh: this.extractById(profilePage.html, "ctl00_ContentPlaceHolder1_lblNoiSinh") || this.extractById(profilePage.html, "lblNoiSinh"),
          loaiDaoTao: this.extractById(profilePage.html, "ctl00_ContentPlaceHolder1_lblLoaiDaoTao") || this.extractById(profilePage.html, "lblLoaiDaoTao"),
          bacDaoTao: this.extractById(profilePage.html, "ctl00_ContentPlaceHolder1_lblBacDaoTao") || this.extractById(profilePage.html, "lblBacDaoTao"),
          nganh: this.extractById(profilePage.html, "ctl00_ContentPlaceHolder1_lblNganhHoc") || this.extractById(profilePage.html, "lblNganhHoc")
        };
      }
    } catch {
      // Non-fatal if TraCuuThongTin isn't accessible for this role
    }

    const fullName = studentProfile?.hoTen || greeting || cleanUser;
    const syncedData: DkhpSyncedData = {
      source: "dkhp.itc.edu.vn",
      greeting: greeting || `Xin chào: ${fullName}`,
      currentUrl: loginRes.finalUrl,
      menuLinks: this.extractMenuLinks(loginRes.html),
      studentProfile
    };

    const sid = crypto.randomUUID();
    this.sessions.set(sid, {
      username: cleanUser,
      role,
      fullName,
      cookies: jar,
      syncedData,
      createdAt: Date.now()
    });

    const accessToken = jwt.sign(
      { sid, username: cleanUser, role, fullName, source: "dkhp.itc.edu.vn" },
      JWT_SECRET,
      { expiresIn: "4h" }
    );

    return {
      accessToken,
      user: {
        username: cleanUser,
        role,
        fullName,
        source: "dkhp.itc.edu.vn"
      },
      dkhpData: syncedData
    };
  }

  getSession(authHeader?: string) {
    if (!authHeader?.startsWith("Bearer ")) return null;
    try {
      const payload = jwt.verify(authHeader.slice(7), JWT_SECRET) as {
        sid?: string;
        username: string;
        role: string;
        fullName: string;
        source?: string;
      };
      const stored = payload.sid ? this.sessions.get(payload.sid) : undefined;
      return {
        user: {
          username: payload.username,
          role: payload.role,
          fullName: payload.fullName,
          source: payload.source || "local"
        },
        dkhpData: stored?.syncedData || null
      };
    } catch {
      return null;
    }
  }

  private extractTables(html: string): Array<{ headers: string[]; rows: string[][] }> {
    const results: Array<{ headers: string[]; rows: string[][] }> = [];
    const tableRegex = /<table\b[^>]*>([\s\S]*?)<\/table>/gi;
    let tm: RegExpExecArray | null;
    while ((tm = tableRegex.exec(html)) !== null) {
      const tableHtml = tm[1];
      // Skip nested layout tables
      if (/<table\b/i.test(tableHtml)) continue;

      const rows: string[][] = [];
      let headers: string[] = [];
      const trRegex = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
      let trm: RegExpExecArray | null;
      while ((trm = trRegex.exec(tableHtml)) !== null) {
        const rowHtml = trm[1];
        const ths = [...rowHtml.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => this.stripTags(m[1]));
        if (ths.length > 0 && headers.length === 0) {
          headers = ths;
          continue;
        }
        const tds = [...rowHtml.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => this.stripTags(m[1]));
        if (tds.length > 0 && tds.some((c) => c.length > 0)) {
          rows.push(tds);
        }
      }

      // If no <th> was found, promote first row as headers when there are >=2 rows & >=2 cols
      if (headers.length === 0 && rows.length >= 2 && rows[0].length >= 2) {
        headers = rows.shift() || [];
      }

      if ((headers.length >= 2 || rows.length >= 2) && (headers.length > 0 || rows.some((r) => r.length >= 2))) {
        results.push({ headers, rows });
      }
    }
    return results;
  }

  private extractInfoPairs(html: string): Array<{ label: string; value: string }> {
    const pairs: Array<{ label: string; value: string }> = [];
    const seen = new Set<string>();
    const spanPairRe = /<div[^>]*class=["']mthleft["'][^>]*>([\s\S]*?)<\/div>\s*<div[^>]*class=["']mthright["'][^>]*>([\s\S]*?)<\/div>/gi;
    let m: RegExpExecArray | null;
    while ((m = spanPairRe.exec(html)) !== null) {
      const label = this.stripTags(m[1]).replace(/:$/, "").trim();
      const value = this.stripTags(m[2]).trim();
      if (label && value && !seen.has(label)) {
        seen.add(label);
        pairs.push({ label, value });
      }
    }
    return pairs;
  }

  async fetchPortalPage(authHeader: string | undefined, targetUrl: string) {
    if (!authHeader?.startsWith("Bearer ")) {
      throw new UnauthorizedException("Vui lòng đăng nhập để xem dữ liệu từ dkhp.itc.edu.vn.");
    }
    let payload: { sid?: string };
    try {
      payload = jwt.verify(authHeader.slice(7), JWT_SECRET) as { sid?: string };
    } catch {
      throw new UnauthorizedException("Phiên đăng nhập hết hạn.");
    }

    const stored = payload.sid ? this.sessions.get(payload.sid) : undefined;
    if (!stored) {
      throw new UnauthorizedException("Phiên làm việc trên dkhp.itc.edu.vn đã hết hạn, vui lòng đăng nhập lại.");
    }

    const cleanUrl = (targetUrl || "").trim();
    if (!/^https?:\/\/(www\.)?dkhp\.itc\.edu\.vn(\/|$)/i.test(cleanUrl)) {
      throw new UnauthorizedException("Chỉ hỗ trợ lấy dữ liệu từ dkhp.itc.edu.vn.");
    }

    const { html, finalUrl } = await this.fetchWithCookies(cleanUrl, stored.cookies);

    // Isolate main content area if present
    const mainMatch =
      html.match(/<div[^>]*id=["'](?:main|chung|content)["'][^>]*>([\s\S]*?)<div[^>]*id=["'](?:right|footer)["']/i) ||
      html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    const scope = mainMatch ? mainMatch[1] : html;

    const titleMatch =
      scope.match(/class=["'](?:mtitle3|dsdiv1|cttitle|fortit)["'][^>]*>([\s\S]*?)<\/div>/i) ||
      html.match(/<title>([\s\S]*?)<\/title>/i);
    const pageTitle = titleMatch ? this.stripTags(titleMatch[1]) : "Dữ liệu Cổng ĐKHP";

    const infoPairs = this.extractInfoPairs(scope);
    const tables = this.extractTables(scope);

    // Extract key notices / paragraphs if no tables or as summary
    const messages: string[] = [];
    const msgMatches = scope.matchAll(/<(?:span|div|p)[^>]*id=["'][^"']*lblThongBao[^"']*["'][^>]*>([\s\S]*?)<\/(?:span|div|p)>/gi);
    for (const mm of msgMatches) {
      const txt = this.stripTags(mm[1]);
      if (txt) messages.push(txt);
    }

    return {
      url: finalUrl,
      pageTitle,
      infoPairs,
      tables,
      messages
    };
  }
}
