import Link from "next/link";
import { DkhpShell } from "@/components/DkhpShell";
import { apiFetch, ArticleItem } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function DkhpTinTucPage() {
  let items: ArticleItem[] = [];
  try {
    items = await apiFetch<ArticleItem[]>("/api/articles?type=TinTuc");
  } catch {
    items = [];
  }

  return (
    <DkhpShell title="Tin tức ĐKHP" subtitle="Tin tức sinh viên, sự kiện và chuyên đề công nghệ tại ITC.">
      <div className="dkhp-panel">
        <div className="dkhp-panel-title"><span>📰 Danh sách Tin tức</span></div>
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
