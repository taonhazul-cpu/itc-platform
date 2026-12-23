"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { DkhpShell } from "@/components/DkhpShell";
import { apiFetch, StudentRecord } from "@/lib/api";

function TraCuuContent() {
  const searchParams = useSearchParams();
  const [msv, setMsv] = useState(searchParams.get("msv") || "");
  const [mode, setMode] = useState<"grades" | "tuition">("grades");
  const [student, setStudent] = useState<StudentRecord | null>(null);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  async function lookup(targetMsv: string, targetMode: "grades" | "tuition") {
    const clean = targetMsv.trim().toUpperCase();
    if (!clean) {
      setFeedback({ type: "error", text: "Vui lòng nhập Mã sinh viên để tra cứu." });
      return;
    }
    setMode(targetMode);
    setLoading(true);
    setFeedback(null);
    try {
      const data = await apiFetch<StudentRecord>(`/api/students/${encodeURIComponent(clean)}`);
      setStudent(data);
      setFeedback({
        type: "success",
        text: `Đã tải dữ liệu ${targetMode === "grades" ? "điểm" : "học phí"} của ${data.hoTen} (${data.msv}).`
      });
    } catch (ex) {
      setStudent(null);
      setFeedback({ type: "error", text: ex instanceof Error ? ex.message : "Không tìm thấy sinh viên." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const q = searchParams.get("msv");
    if (q) {
      setMsv(q);
      lookup(q, "grades");
    }
  }, [searchParams]);

  return (
    <DkhpShell
      title="Tra cứu Điểm & Học phí"
      subtitle="Truy vấn hồ sơ sinh viên, bảng điểm học phần và công nợ học phí trực tiếp từ NestJS + Prisma."
    >
      <div className="dkhp-panel">
        <div className="dkhp-panel-title"><span>🔍 Nhập Mã sinh viên cần tra cứu</span></div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          <input
            type="text"
            className="form-control"
            style={{ flex: 1, minWidth: 220 }}
            value={msv}
            onChange={(e) => setMsv(e.target.value)}
            placeholder="Nhập mã sinh viên (vd: CD26CT1101)"
          />
          <button type="button" disabled={loading} className="btn btn-primary btn-sm" onClick={() => lookup(msv, "grades")}>
            📊 Xem điểm
          </button>
          <button type="button" disabled={loading} className="btn btn-accent btn-sm" onClick={() => lookup(msv, "tuition")}>
            💳 Xem học phí
          </button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", marginTop: 12 }}>
          <span style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>Mã SV mẫu:</span>
          {["CD26CT1101", "CD25LG0215"].map((sample) => (
            <button
              key={sample}
              type="button"
              className="demo-chip"
              onClick={() => {
                setMsv(sample);
                lookup(sample, mode);
              }}
            >
              {sample}
            </button>
          ))}
        </div>
        {feedback && <div className={`notice-banner show ${feedback.type}`}>{feedback.text}</div>}
      </div>

      {student && (
        <>
          <div className="dkhp-panel">
            <div className="dkhp-panel-title"><span>📋 Thông tin Sinh viên</span></div>
            <div className="info-kv-grid">
              <div className="info-kv-item"><div className="info-kv-label">Mã Sinh Viên</div><div className="info-kv-val">{student.msv}</div></div>
              <div className="info-kv-item"><div className="info-kv-label">Lớp học</div><div className="info-kv-val">{student.lop}</div></div>
              <div className="info-kv-item"><div className="info-kv-label">Họ tên SV</div><div className="info-kv-val">{student.hoTen}</div></div>
              <div className="info-kv-item"><div className="info-kv-label">Loại đào tạo</div><div className="info-kv-val">{student.loaiDaoTao}</div></div>
              <div className="info-kv-item"><div className="info-kv-label">Ngày sinh</div><div className="info-kv-val">{student.ngaySinh}</div></div>
              <div className="info-kv-item"><div className="info-kv-label">Bậc đào tạo</div><div className="info-kv-val">{student.bacDaoTao}</div></div>
              <div className="info-kv-item"><div className="info-kv-label">Nơi sinh</div><div className="info-kv-val">{student.noiSinh}</div></div>
              <div className="info-kv-item"><div className="info-kv-label">Ngành học</div><div className="info-kv-val">{student.nganh}</div></div>
            </div>
          </div>

          <div className="dkhp-panel">
            <div className="dkhp-panel-title">
              <span>{mode === "grades" ? "📊 Bảng điểm học phần" : "💳 Tình trạng học phí"}</span>
            </div>
            <div className="dkhp-table-wrap">
              {mode === "grades" ? (
                <table className="dkhp-table">
                  <thead>
                    <tr><th>Mã HP</th><th>Tên học phần</th><th>TC</th><th>QT</th><th>Thi</th><th>Tổng kết</th><th>Xếp loại</th></tr>
                  </thead>
                  <tbody>
                    {student.grades.map((g) => (
                      <tr key={g.id}>
                        <td><strong>{g.maHP}</strong></td>
                        <td>{g.tenHP}</td>
                        <td>{g.tinChi}</td>
                        <td>{g.diemQT}</td>
                        <td>{g.diemThi}</td>
                        <td><strong>{g.tongKet}</strong></td>
                        <td><span className="badge-pill">{g.xepLoai}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="dkhp-table">
                  <thead>
                    <tr><th>Học kỳ</th><th>Phải đóng</th><th>Đã đóng</th><th>Còn nợ</th><th>Trạng thái</th></tr>
                  </thead>
                  <tbody>
                    {student.tuitions.map((t) => (
                      <tr key={t.id}>
                        <td><strong>{t.hocKy}</strong></td>
                        <td>{t.phaiDong}</td>
                        <td>{t.daDong}</td>
                        <td><strong>{t.conNo}</strong></td>
                        <td>{t.trangThai}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </>
      )}
    </DkhpShell>
  );
}

export default function TraCuuPage() {
  return (
    <Suspense fallback={<div className="container section">Đang tải...</div>}>
      <TraCuuContent />
    </Suspense>
  );
}
