import Link from "next/link";
import { apiFetch, ArticleItem, ProgramItem } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let programs: ProgramItem[] = [];
  let articles: ArticleItem[] = [];
  try {
    [programs, articles] = await Promise.all([
      apiFetch<ProgramItem[]>("/api/programs?level=caodang"),
      apiFetch<ArticleItem[]>("/api/articles")
    ]);
  } catch {
    // Fallback when API is offline
  }

  return (
    <>
      {/* Banner chuẩn kích thước gốc itc.edu.vn */}
      <section className="home-hero-banner">
        <img
          src="/assets/images/v3_web_slogan.jpg"
          alt="Trường Cao đẳng Công nghệ thông tin TP.HCM - Thực học Thực nghiệp"
        />
        <div className="home-cta-strip">
          <div className="container" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div>
              <h1 style={{ fontSize: 21, fontWeight: 800, color: "#fff", margin: 0 }}>
                TRƯỜNG CAO ĐẲNG CÔNG NGHỆ THÔNG TIN TP. HỒ CHÍ MINH (ITC)
              </h1>
              <p style={{ margin: "4px 0 0", fontSize: 14, color: "rgba(255,255,255,0.9)" }}>
                Mã trường: CDC • Thực học – Thực nghiệp • Đồng bộ Cổng Đăng ký Học phần (ĐKHP)
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/tuyen-sinh#dang-ky" className="btn btn-accent">
                Đăng ký xét tuyển 2027
              </Link>
              <Link href="/dkhp" className="btn btn-outline-white">
                Vào Cổng ĐKHP →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tin tức & Tuyển sinh nổi bật */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Cập nhật từ ITC</span>
              <h2 className="section-title">Tin tức &amp; Thông báo mới nhất</h2>
            </div>
            <Link href="/thong-bao" className="btn btn-outline btn-sm">
              Xem tất cả →
            </Link>
          </div>

          <div className="grid-3">
            {articles.slice(0, 6).map((a) => (
              <article key={a.id} className="card">
                <img src={a.image} alt={a.title} className="card-img" />
                <div className="card-body">
                  <span className="card-tag accent">{a.dept} • {a.date}</span>
                  <h3 className="card-title">{a.title}</h3>
                  <p className="card-text">{a.summary}</p>
                  <Link href={`/dkhp/chi-tiet?slug=${encodeURIComponent(a.slug)}`} className="btn btn-outline btn-sm">
                    Xem chi tiết →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ngành đào tạo */}
      <section className="section" style={{ background: "#eef3f9" }}>
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-eyebrow">Chương trình đào tạo</span>
              <h2 className="section-title">Ngành đào tạo trọng điểm</h2>
            </div>
            <Link href="/dao-tao" className="btn btn-outline btn-sm">
              Xem tất cả ngành →
            </Link>
          </div>

          <div className="grid-4">
            {programs.slice(0, 8).map((p) => (
              <div key={p.id} className="major-card">
                <div>
                  <span className="major-code">{p.code}</span>
                  <h3 className="major-name" style={{ marginTop: 8 }}>{p.name}</h3>
                  <p style={{ fontSize: 13, color: "var(--itc-muted)", marginTop: 6 }}>
                    Chỉ tiêu: {p.quota} • {p.degree}
                  </p>
                </div>
                {p.pdf && (
                  <a href={p.pdf} target="_blank" rel="noopener noreferrer" style={{ color: "var(--itc-blue)", fontWeight: 700, fontSize: 13, marginTop: 10 }}>
                    Đề cương PDF ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
