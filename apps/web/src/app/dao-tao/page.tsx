"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch, ProgramItem } from "@/lib/api";

export default function DaoTaoPage() {
  const [level, setLevel] = useState("caodang");
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    apiFetch<ProgramItem[]>(`/api/programs?level=${level}`)
      .then(setPrograms)
      .catch(() => setPrograms([]))
      .finally(() => setLoading(false));
  }, [level]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Trang chủ</Link> / <span>Đào tạo</span></div>
          <h1>Chương trình Đào tạo ITC</h1>
          <p>Dữ liệu đồng bộ trực tiếp từ hệ thống Backend API &amp; Cổng ĐKHP.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="tabs">
            <button type="button" className={`tab-btn ${level === "caodang" ? "active" : ""}`} onClick={() => setLevel("caodang")}>
              Cao đẳng chính quy
            </button>
            <button type="button" className={`tab-btn ${level === "lienthong" ? "active" : ""}`} onClick={() => setLevel("lienthong")}>
              Liên thông CĐ &amp; ĐH
            </button>
            <button type="button" className={`tab-btn ${level === "trungcap" ? "active" : ""}`} onClick={() => setLevel("trungcap")}>
              Trung cấp / CĐ 9+
            </button>
          </div>

          {loading ? (
            <p>Đang tải danh sách ngành...</p>
          ) : (
            <div className="dkhp-panel">
              <div className="dkhp-table-wrap">
                <table className="dkhp-table">
                  <thead>
                    <tr>
                      <th>Mã ngành</th>
                      <th>Tên ngành</th>
                      <th>Khoa</th>
                      <th>Chỉ tiêu</th>
                      <th>Tiếng Anh</th>
                      <th>Danh hiệu</th>
                      <th>Đề cương</th>
                    </tr>
                  </thead>
                  <tbody>
                    {programs.map((p) => (
                      <tr key={p.id}>
                        <td><strong>{p.code}</strong></td>
                        <td>{p.name}</td>
                        <td>{p.faculty}</td>
                        <td>{p.quota}</td>
                        <td>{p.english}</td>
                        <td>{p.degree}</td>
                        <td>
                          {p.pdf ? (
                            <a href={p.pdf} target="_blank" rel="noopener noreferrer" className="demo-chip">
                              📄 PDF ↗
                            </a>
                          ) : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
