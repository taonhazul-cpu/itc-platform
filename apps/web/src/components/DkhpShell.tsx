"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

const DAYS = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];

export function DkhpShell({
  title,
  subtitle,
  children
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/dkhp";
  const { user, dkhpData, login, logout } = useAuth();
  const [clock, setClock] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("SinhVien");
  const [err, setErr] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const yyyy = d.getFullYear();
      const hh = String(d.getHours()).padStart(2, "0");
      const min = String(d.getMinutes()).padStart(2, "0");
      const ss = String(d.getSeconds()).padStart(2, "0");
      setClock(`🕒 ${DAYS[d.getDay()]}, ${dd}/${mm}/${yyyy} — ${hh}:${min}:${ss}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setSubmitting(true);
    try {
      await login(username, password, role);
      setPassword("");
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : "Đăng nhập dkhp.itc.edu.vn thất bại.");
    } finally {
      setSubmitting(false);
    }
  }

  const subnav = [
    { href: "/dkhp", label: "🏠 Trang chủ ĐKHP" },
    { href: "/dkhp/tra-cuu", label: "📊 Tra cứu Điểm & Học phí" },
    { href: "/dkhp/chuong-trinh-dao-tao", label: "📚 Chương trình đào tạo" },
    { href: "/dkhp/van-bang", label: "🎓 Tra cứu Văn bằng" },
    { href: "/dkhp/tin-tuc", label: "📰 Tin tức ĐKHP" },
    { href: "/dkhp/thong-bao", label: "📢 Thông báo học vụ" }
  ];

  const profile = dkhpData?.studentProfile;

  const groupedTabs = React.useMemo(() => {
    const links = dkhpData?.menuLinks || [];
    if (!links.length) return [];

    const groups = [
      { key: "overview", label: "🏠 Tổng quan", match: /trang chủ|web thông tin|chương trình|thông báo|tin tức/i, items: [] as typeof links },
      { key: "dkhp", label: "📝 Đăng ký học phần", match: /học phần|ngoài ngành/i, items: [] as typeof links },
      { key: "schedule", label: "📅 Lịch & Kết quả", match: /thời khóa biểu|lịch thi|kết quả/i, items: [] as typeof links },
      { key: "finance", label: "💳 Học phí & Khen thưởng", match: /học phí|học bổng|khen thưởng|kỷ luật/i, items: [] as typeof links },
      { key: "account", label: "👤 Cá nhân & Dịch vụ", match: /cá nhân|mật khẩu|email|cấp giấy/i, items: [] as typeof links }
    ];

    for (const lnk of links) {
      const target = groups.find((g) => g.match.test(lnk.label)) || groups[0];
      target.items.push(lnk);
    }
    return groups.filter((g) => g.items.length > 0);
  }, [dkhpData?.menuLinks]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link href="/">Trang chủ ITC</Link> / <Link href="/dkhp">Cổng ĐKHP</Link> / <span>{title}</span>
          </div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          {clock && <div className="clock-pill">{clock}</div>}
          <div className="dkhp-subnav">
            {subnav.map((item) => (
              <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : ""}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container dkhp-layout">
          <div>
            {/* Dữ liệu đồng bộ sau khi đăng nhập dkhp.itc.edu.vn */}
            {user && dkhpData && (
              <div className="dkhp-panel dkhp-sync-compact" style={{ marginBottom: 20 }}>
                <div className="dkhp-sync-top">
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ fontWeight: 700, color: "var(--itc-navy)", fontSize: 14 }}>
                      ✅ Đã đồng bộ từ {dkhpData.source}
                    </span>
                    <span className="badge-pill">
                      {user.username} • {user.fullName}
                    </span>
                  </div>
                  {profile?.lop && (
                    <span style={{ fontSize: 12, color: "var(--itc-muted)" }}>
                      Lớp: <strong>{profile.lop}</strong> {profile.nganh ? `• ${profile.nganh}` : ""}
                    </span>
                  )}
                </div>

                {groupedTabs.length > 0 && (
                  <nav className="dkhp-sync-bar" aria-label="Chức năng ĐKHP đã đồng bộ">
                    {groupedTabs.map((tab) => (
                      <div key={tab.key} className="dkhp-sync-tab">
                        <button type="button" className="dkhp-sync-trigger">
                          <span>{tab.label}</span>
                          <span style={{ fontSize: 10, opacity: 0.85 }}>▾</span>
                        </button>
                        <div className="dkhp-sync-dropdown">
                          {tab.items.map((lnk, idx) => {
                            const isDkhpLink = /^https?:\/\/(www\.)?dkhp\.itc\.edu\.vn/i.test(lnk.href);
                            if (isDkhpLink) {
                              return (
                                <Link
                                  key={`${lnk.href}-${idx}`}
                                  href={`/dkhp/xem?url=${encodeURIComponent(lnk.href)}&title=${encodeURIComponent(lnk.label)}`}
                                >
                                  <span>{lnk.label}</span>
                                  <span style={{ fontSize: 11, opacity: 0.6 }}>→</span>
                                </Link>
                              );
                            }
                            return (
                              <Link key={`${lnk.href}-${idx}`} href="/">
                                <span>{lnk.label}</span>
                                <span style={{ fontSize: 11, opacity: 0.6 }}>→</span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </nav>
                )}
              </div>
            )}

            {children}
          </div>

          <aside>
            <div className="dkhp-panel">
              {user ? (
                <>
                  <div className="dkhp-panel-title">
                    <span>👤 Đã đăng nhập ĐKHP</span>
                    <span className="badge-pill">{user.role}</span>
                  </div>
                  <div style={{ background: "var(--itc-bg)", padding: 14, borderRadius: 8, border: "1px solid var(--itc-border)", marginBottom: 14 }}>
                    <div style={{ fontSize: 12, color: "var(--itc-muted)" }}>Tài khoản ({user.source || "dkhp.itc.edu.vn"})</div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: "var(--itc-navy)" }}>
                      {user.fullName} ({user.username})
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <Link href={`/dkhp/tra-cuu?msv=${encodeURIComponent(user.username)}`} className="btn btn-primary btn-sm">
                      📊 Xem điểm &amp; học phí
                    </Link>
                    <Link href="/dkhp/chuong-trinh-dao-tao" className="btn btn-outline btn-sm">
                      📚 Xem chương trình đào tạo
                    </Link>
                    <button
                      type="button"
                      onClick={logout}
                      className="btn btn-sm"
                      style={{ background: "#fee2e2", color: "#991b1b" }}
                    >
                      Đăng xuất
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="dkhp-panel-title">
                    <span>🔐 Đăng nhập dkhp.itc.edu.vn</span>
                  </div>
                  <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div className="form-group">
                      <label htmlFor="txttaikhoan">Tài khoản (Mã SV / GV)</label>
                      <input
                        id="txttaikhoan"
                        type="text"
                        className="form-control"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Nhập mã sinh viên"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="txtmatkhau">Mật khẩu</label>
                      <input
                        id="txtmatkhau"
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Nhập mật khẩu"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="dropvaitro">Vai trò</label>
                      <select id="dropvaitro" className="form-control" value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="SinhVien">Sinh viên</option>
                        <option value="GiaoVien">Giảng viên</option>
                      </select>
                    </div>
                    <button type="submit" disabled={submitting} className="btn btn-primary" style={{ width: "100%" }}>
                      {submitting ? "Đang gửi tới dkhp.itc.edu.vn..." : "Đăng nhập"}
                    </button>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12 }}>
                      <a
                        href="https://dkhp.itc.edu.vn/forgetPass.aspx"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "var(--itc-blue)", fontWeight: 600 }}
                      >
                        Quên mật khẩu? ↗
                      </a>
                      <span style={{ color: "var(--itc-muted)" }}>Xác thực qua dkhp.itc.edu.vn</span>
                    </div>
                    {err && <div className="notice-banner show error">{err}</div>}
                  </form>
                </>
              )}
            </div>

            <div className="dkhp-panel">
              <div className="dkhp-panel-title">
                <span>🔗 Liên kết đồng bộ ITC</span>
              </div>
              <ul className="footer-links" style={{ color: "var(--itc-text)" }}>
                <li><Link href="/">🏫 Trang chủ ITC Website</Link></li>
                <li><Link href="/dao-tao">🎓 Chương trình Đào tạo ITC</Link></li>
                <li><Link href="/tuyen-sinh">📝 Tuyển sinh 2027</Link></li>
                <li><Link href="/thong-bao">📢 Tin tức &amp; Thông báo</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
