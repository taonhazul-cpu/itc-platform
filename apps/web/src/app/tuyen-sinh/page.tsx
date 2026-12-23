"use client";

import { useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";

export default function TuyenSinhPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [programCode, setProgramCode] = useState("6480201");
  const [method, setMethod] = useState("Xét học bạ THPT");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    setSubmitting(true);
    try {
      const res = await apiFetch<{ message: string; application: { id: number } }>("/api/admissions", {
        method: "POST",
        body: JSON.stringify({ fullName, phone, email, programCode, method, note })
      });
      setStatus({ type: "success", text: `${res.message} (Mã hồ sơ: #${res.application.id})` });
      setFullName("");
      setPhone("");
      setEmail("");
      setNote("");
    } catch (ex) {
      setStatus({ type: "error", text: ex instanceof Error ? ex.message : "Gửi hồ sơ thất bại." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Trang chủ</Link> / <span>Tuyển sinh 2027</span></div>
          <h1>Tuyển sinh Cao đẳng &amp; Trung cấp 2027</h1>
          <p>Đăng ký xét tuyển trực tuyến — dữ liệu được lưu trực tiếp vào hệ thống Database của Nhà trường.</p>
        </div>
      </section>

      <section className="section" id="dang-ky">
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="dkhp-panel">
            <div className="dkhp-panel-title"><span>📝 Phiếu Đăng ký Xét tuyển Trực tuyến</span></div>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="grid-2" style={{ gap: 14 }}>
                <div className="form-group">
                  <label htmlFor="ts-name">Họ và tên *</label>
                  <input id="ts-name" className="form-control" value={fullName} onChange={(e) => setFullName(e.target.value)} required placeholder="Nguyễn Văn A" />
                </div>
                <div className="form-group">
                  <label htmlFor="ts-phone">Số điện thoại / Zalo *</label>
                  <input id="ts-phone" className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="090xxxxxxx" />
                </div>
              </div>
              <div className="grid-2" style={{ gap: 14 }}>
                <div className="form-group">
                  <label htmlFor="ts-email">Email</label>
                  <input id="ts-email" type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="ts-program">Ngành đăng ký</label>
                  <select id="ts-program" className="form-control" value={programCode} onChange={(e) => setProgramCode(e.target.value)}>
                    <option value="6480201">6480201 - Công nghệ thông tin</option>
                    <option value="6480207">6480207 - Lập trình máy tính</option>
                    <option value="6210402">6210402 - Thiết kế đồ họa</option>
                    <option value="6340113">6340113 - Logistics &amp; Quản lý chuỗi cung ứng</option>
                    <option value="6340404">6340404 - Quản trị kinh doanh</option>
                    <option value="6340116">6340116 - Marketing</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="ts-method">Phương thức xét tuyển</label>
                <select id="ts-method" className="form-control" value={method} onChange={(e) => setMethod(e.target.value)}>
                  <option value="Xét học bạ THPT">Xét học bạ THPT</option>
                  <option value="Xét điểm thi THPT">Xét điểm thi tốt nghiệp THPT</option>
                  <option value="Xét ĐGNL ĐHQG">Xét điểm ĐGNL ĐHQG TP.HCM</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="ts-note">Ghi chú</label>
                <textarea id="ts-note" className="form-control" rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Câu hỏi tư vấn thêm..." />
              </div>
              <button type="submit" disabled={submitting} className="btn btn-accent">
                {submitting ? "Đang gửi hồ sơ..." : "Gửi hồ sơ xét tuyển"}
              </button>
              {status && <div className={`notice-banner show ${status.type}`}>{status.text}</div>}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
