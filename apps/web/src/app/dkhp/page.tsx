import Link from "next/link";
import { DkhpShell } from "@/components/DkhpShell";
import { apiFetch, ArticleItem } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function DkhpHomePage() {
  let articles: ArticleItem[] = [];
  try {
    articles = await apiFetch<ArticleItem[]>("/api/articles");
  } catch {
    articles = [];
  }

  const notices = articles.filter((a) => a.type === "ThongBao").slice(0, 5);
  const news = articles.filter((a) => a.type === "TinTuc").slice(0, 5);

  return (
    <DkhpShell
      title="Cổng Đăng ký Học phần (ĐKHP)"
      subtitle="Hệ thống tra cứu điểm thi, học phí, khung chương trình đào tạo, văn bằng tốt nghiệp và thông báo học vụ ITC."
    >
      <div className="dkhp-panel">
        <div className="dkhp-panel-title"><span>⚡ Tiện ích Học vụ Trực tuyến</span></div>
        <div className="grid-2" style={{ gap: 16 }}>
          <Link href="/dkhp/tra-cuu" className="major-card">
            <div>
              <span className="major-code">Điểm &amp; Học phí</span>
              <h3 className="major-name" style={{ marginTop: 6 }}>📊 Tra cứu Điểm &amp; Công nợ</h3>
              <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: 4 }}>
                Truy vấn trực tiếp từ Database sinh viên theo Mã SV.
              </p>
            </div>
            <span style={{ color: "var(--primary)", fontWeight: 700, fontSize: "0.86rem" }}>Tra cứu ngay →</span>
          </Link>

          <Link href="/dkhp/chuong-trinh-dao-tao" className="major-card">
            <div>
              <span className="major-code">Đào tạo</span>
              <h3 className="major-name" style={{ marginTop: 6 }}>📚 Khung Chương trình Đào tạo</h3>
              <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: 4 }}>
                Lọc ngành theo bậc đào tạo, khoa chuyên môn &amp; tải PDF.
              </p>
            </div>
            <span style={{ color: "var(--primary)", fontWeight: 700, fontSize: "0.86rem" }}>Xem CTĐT →</span>
          </Link>

          <Link href="/dkhp/van-bang" className="major-card">
            <div>
              <span className="major-code">Văn bằng</span>
              <h3 className="major-name" style={{ marginTop: 6 }}>🎓 Tra cứu Số hiệu Văn bằng</h3>
              <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: 4 }}>
                Xác thực văn bằng tốt nghiệp Cao đẳng, Trung cấp ITC.
              </p>
            </div>
            <span style={{ color: "var(--primary)", fontWeight: 700, fontSize: "0.86rem" }}>Kiểm tra ngay →</span>
          </Link>

          <Link href="/tuyen-sinh#dang-ky" className="major-card">
            <div>
              <span className="major-code">Tuyển sinh</span>
              <h3 className="major-name" style={{ marginTop: 6 }}>📝 Đăng ký Xét tuyển 2027</h3>
              <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: 4 }}>
                Nộp hồ sơ xét tuyển trực tuyến lưu vào Database ITC.
              </p>
            </div>
            <span style={{ color: "var(--primary)", fontWeight: 700, fontSize: "0.86rem" }}>Đăng ký →</span>
          </Link>
        </div>
      </div>

      <div className="dkhp-panel">
        <div className="dkhp-panel-title">
          <span>📢 Thông báo học vụ mới</span>
          <Link href="/dkhp/thong-bao" className="btn btn-outline btn-sm">Xem tất cả →</Link>
        </div>
        {notices.map((item) => (
          <div key={item.id} className="article-row">
            <img src={item.image} alt={item.title} />
            <div>
              <Link href={`/dkhp/chi-tiet?slug=${encodeURIComponent(item.slug)}`} className="article-row-title">
                {item.title}
              </Link>
              <div className="article-row-meta">{item.dept} • {item.date}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="dkhp-panel">
        <div className="dkhp-panel-title">
          <span>📰 Tin tức mới cập nhật</span>
          <Link href="/dkhp/tin-tuc" className="btn btn-outline btn-sm">Xem tất cả →</Link>
        </div>
        {news.map((item) => (
          <div key={item.id} className="article-row">
            <img src={item.image} alt={item.title} />
            <div>
              <Link href={`/dkhp/chi-tiet?slug=${encodeURIComponent(item.slug)}`} className="article-row-title">
                {item.title}
              </Link>
              <div className="article-row-meta">{item.dept} • {item.date}</div>
            </div>
          </div>
        ))}
      </div>
    </DkhpShell>
  );
}
