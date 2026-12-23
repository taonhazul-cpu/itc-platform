"use client";

import { useState } from "react";
import { DkhpShell } from "@/components/DkhpShell";
import { apiFetch, DiplomaRecord } from "@/lib/api";

export default function VanBangPage() {
  const [soHieu, setSoHieu] = useState("");
  const [diploma, setDiploma] = useState<DiplomaRecord | null>(null);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function search(code: string) {
    const clean = code.trim().toUpperCase();
    if (!clean) {
      setFeedback({ type: "error", text: "Vui lòng nhập số hiệu văn bằng." });
      return;
    }
    setFeedback(null);
    try {
      const data = await apiFetch<DiplomaRecord>(`/api/diplomas/${encodeURIComponent(clean)}`);
      setDiploma(data);
      setFeedback({ type: "success", text: `Tìm thấy văn bằng hợp lệ: ${data.soHieu}.` });
    } catch (ex) {
      setDiploma(null);
      setFeedback({ type: "error", text: ex instanceof Error ? ex.message : "Không tìm thấy văn bằng." });
    }
  }

  return (
    <DkhpShell
      title="Tra cứu Văn bằng"
      subtitle="Xác thực thông tin văn bằng tốt nghiệp hệ Cao đẳng, Trung cấp tại ITC."
    >
      <div className="dkhp-panel">
        <div className="dkhp-panel-title"><span>🎓 Nhập Số hiệu Văn bằng</span></div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <input
            type="text"
            className="form-control"
            style={{ flex: 1, minWidth: 220 }}
            value={soHieu}
            onChange={(e) => setSoHieu(e.target.value)}
            placeholder="Ví dụ: CD123456"
          />
          <button type="button" className="btn btn-primary btn-sm" onClick={() => search(soHieu)}>
            Xem thông tin
          </button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginTop: 12 }}>
          <span style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>Số hiệu mẫu:</span>
          {["CD123456", "ITC2026001"].map((sample) => (
            <button
              key={sample}
              type="button"
              className="demo-chip"
              onClick={() => {
                setSoHieu(sample);
                search(sample);
              }}
            >
              {sample}
            </button>
          ))}
        </div>

        {feedback && <div className={`notice-banner show ${feedback.type}`}>{feedback.text}</div>}

        {diploma && (
          <div className="info-kv-grid" style={{ marginTop: 16 }}>
            <div className="info-kv-item"><div className="info-kv-label">Số hiệu văn bằng</div><div className="info-kv-val">{diploma.soHieu}</div></div>
            <div className="info-kv-item"><div className="info-kv-label">Họ và tên</div><div className="info-kv-val">{diploma.hoTen}</div></div>
            <div className="info-kv-item"><div className="info-kv-label">Ngày sinh</div><div className="info-kv-val">{diploma.ngaySinh}</div></div>
            <div className="info-kv-item"><div className="info-kv-label">Ngành đào tạo</div><div className="info-kv-val">{diploma.nganh}</div></div>
            <div className="info-kv-item"><div className="info-kv-label">Hệ / Bậc</div><div className="info-kv-val">{diploma.bac}</div></div>
            <div className="info-kv-item"><div className="info-kv-label">Xếp loại</div><div className="info-kv-val">{diploma.xepLoai}</div></div>
            <div className="info-kv-item"><div className="info-kv-label">Năm tốt nghiệp</div><div className="info-kv-val">{diploma.namTotNghiep}</div></div>
            <div className="info-kv-item"><div className="info-kv-label">Số quyết định</div><div className="info-kv-val">{diploma.soQuyetDinh}</div></div>
          </div>
        )}
      </div>
    </DkhpShell>
  );
}
