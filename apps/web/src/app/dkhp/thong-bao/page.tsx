import Link from "next/link";
import { DkhpShell } from "@/components/DkhpShell";
import { apiFetch, ArticleItem } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function DkhpThongBaoPage() {
  let items: ArticleItem[] = [];
  try {
    items = await apiFetch<ArticleItem[]>("/api/articles?type=ThongBao");
  } catch {
    items = [];
  }

  return (
    <DkhpShell title="Thông báo học vụ" subtitle="Thông báo đăng ký môn học, lịch thi, xét tốt nghiệp và học phí.">
      <div className="dkhp-panel">
        <div className="dkhp-panel-title"><span>📢 Danh sách Thông báo</span></div>
        {items.map((item) => (
          <div key={item.id} className="article-row">
            <img src={item.image} alt={item.title} />
            <div>
              <Link href={`/dkhp/chi-tiet?slug=${encodeURIComponent(item.slug)}`} className="article-row-title">
                {item.title}
              </Link>
              <div className="article-row-meta">{item.dept} • {item.date}</div>
              <p style={{ fontSize: "0.86rem", color: "var(--text-muted)", marginTop: 4 }}>{item.summary}</p>
            </div>
          </div>
        ))}
      </div>
    </DkhpShell>
  );
}
