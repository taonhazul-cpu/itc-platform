"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { DkhpShell } from "@/components/DkhpShell";
import { useAuth } from "@/components/AuthContext";
import { apiFetch } from "@/lib/api";

interface DkhpPagePayload {
  url: string;
  pageTitle: string;
  infoPairs: Array<{ label: string; value: string }>;
  tables: Array<{ headers: string[]; rows: string[][] }>;
  messages: string[];
}

function XemContent() {
  const searchParams = useSearchParams();
  const url = searchParams.get("url") || "";
  const titleParam = searchParams.get("title") || "Dữ liệu Cổng ĐKHP";
  const { token, user, loading: authLoading } = useAuth();

  const [data, setData] = useState<DkhpPagePayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (authLoading) return;
    if (!url) {
      setErr("Chưa chọn chức năng cần xem.");
      return;
    }
    if (!token) {
      setErr("Vui lòng đăng nhập tài khoản dkhp.itc.edu.vn ở khung bên phải để xem dữ liệu này.");
      return;
    }

    setLoading(true);
    setErr("");
    apiFetch<DkhpPagePayload>(`/api/dkhp/page?url=${encodeURIComponent(url)}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(setData)
      .catch((ex) => setErr(ex instanceof Error ? ex.message : "Không thể tải dữ liệu từ dkhp.itc.edu.vn."))
      .finally(() => setLoading(false));
  }, [url, token, authLoading]);

  return (
    <DkhpShell
      title={titleParam}
      subtitle="Dữ liệu được lấy trực tiếp từ phiên đã đăng nhập trên dkhp.itc.edu.vn và hiển thị theo giao diện dự án."
    >
      <div className="dkhp-panel">
        <div className="dkhp-panel-title">
          <span>📋 {data?.pageTitle || titleParam}</span>
          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer" className="demo-chip">
              Mở trang gốc ↗
            </a>
          )}
        </div>

        {loading && <p style={{ color: "var(--itc-muted)" }}>Đang tải dữ liệu từ dkhp.itc.edu.vn...</p>}

        {!loading && err && (
          <div className="notice-banner show error">
            {err}
          </div>
        )}

        {!loading && !err && data && (
          <>
            {data.messages.map((msg, i) => (
              <div key={i} className="notice-banner show info" style={{ marginBottom: 12 }}>
                {msg}
              </div>
            ))}

            {data.infoPairs.length > 0 && (
              <div className="info-kv-grid" style={{ marginBottom: 18 }}>
                {data.infoPairs.map((p, idx) => (
                  <div key={idx} className="info-kv-item">
                    <div className="info-kv-label">{p.label}</div>
                    <div className="info-kv-val">{p.value}</div>
                  </div>
                ))}
              </div>
            )}

            {data.tables.length > 0 ? (
              data.tables.map((tbl, tIdx) => (
                <div key={tIdx} className="dkhp-table-wrap" style={{ marginTop: tIdx > 0 ? 20 : 10 }}>
                  <table className="dkhp-table">
                    {tbl.headers.length > 0 && (
                      <thead>
                        <tr>
                          {tbl.headers.map((h, hIdx) => (
                            <th key={hIdx}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                    )}
                    <tbody>
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))
            ) : (
              data.infoPairs.length === 0 &&
              data.messages.length === 0 && (
                <div className="notice-banner show info">
                  {user
                    ? "Trang này trên dkhp.itc.edu.vn hiện chưa có bảng dữ liệu hoặc yêu cầu thao tác trực tiếp trên cổng gốc."
                    : "Vui lòng đăng nhập để xem dữ liệu."}
                </div>
              )
            )}
          </>
        )}
      </div>
    </DkhpShell>
  );
}

export default function XemPage() {
  return (
    <Suspense fallback={<div className="container section">Đang tải...</div>}>
      <XemContent />
    </Suspense>
  );
}
