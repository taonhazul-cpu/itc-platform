import Link from "next/link";
import { DkhpShell } from "@/components/DkhpShell";
import { apiFetch, ArticleItem } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function DkhpDetailPage({
  searchParams
}: {
  searchParams: Promise<{ slug?: string }>;
}) {
  const { slug = "tb-1" } = await searchParams;
  let item: ArticleItem | null = null;
  try {
    item = await apiFetch<ArticleItem>(`/api/articles/${encodeURIComponent(slug)}`);
  } catch {
    item = null;
  }

  return (
    <DkhpShell title="Chi tiết Tin tức & Thông báo" subtitle="Nội dung chi tiết được đồng bộ từ Backend API.">
      <div className="dkhp-panel">
        {item ? (
          <>
            <span className="card-tag accent">{item.dept} • {item.date}</span>
            <h2 style={{ margin: "10px 0 16px", color: "var(--primary-dark)", fontSize: "1.45rem", lineHeight: 1.35 }}>
              {item.title}
            </h2>
            <img
              src={item.image}
              alt={item.title}
              style={{ width: "100%", maxHeight: 360, objectFit: "cover", borderRadius: 10, marginBottom: 18 }}
            />
            <p style={{ fontSize: "1rem", lineHeight: 1.75, marginBottom: 18 }}>{item.summary}</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link href="/dkhp/tra-cuu" className="btn btn-primary btn-sm">Tra cứu Điểm &amp; Học phí</Link>
              <Link href="/dkhp/thong-bao" className="btn btn-outline btn-sm">← Danh sách thông báo</Link>
            </div>
          </>
        ) : (
          <p>Không tìm thấy bài viết hoặc API chưa khởi động.</p>
        )}
      </div>
    </DkhpShell>
  );
}
