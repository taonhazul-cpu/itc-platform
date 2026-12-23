import Link from "next/link";
import { apiFetch, ArticleItem } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function ThongBaoPage() {
  let articles: ArticleItem[] = [];
  try {
    articles = await apiFetch<ArticleItem[]>("/api/articles");
  } catch {
    articles = [];
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Trang chủ</Link> / <span>Thông tin &amp; Thông báo</span></div>
          <h1>Tin tức &amp; Thông báo ITC</h1>
          <p>Đồng bộ trực tiếp giữa Website Nhà trường và Cổng ĐKHP.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            {articles.map((a) => (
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
    </>
  );
}
