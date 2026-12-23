"use client";

import { useEffect, useState } from "react";
import { DkhpShell } from "@/components/DkhpShell";
import { apiFetch, ProgramItem } from "@/lib/api";

export default function DkhpProgramsPage() {
  const [level, setLevel] = useState("caodang");
  const [group, setGroup] = useState("ALL");
  const [programs, setPrograms] = useState<ProgramItem[]>([]);

  useEffect(() => {
    apiFetch<ProgramItem[]>(`/api/programs?level=${level}&group=${encodeURIComponent(group)}`)
      .then(setPrograms)
      .catch(() => setPrograms([]));
  }, [level, group]);

  return (
    <DkhpShell
      title="Chương trình Đào tạo"
      subtitle="Lọc khung chương trình đào tạo theo Bậc và Nhóm ngành từ Backend API."
    >
      <div className="dkhp-panel">
        <div className="dkhp-panel-title"><span>🎯 Bộ lọc Chương trình Đào tạo</span></div>
        <div className="grid-2" style={{ gap: 14 }}>
          <div className="form-group">
            <label htmlFor="dkhp-level">Bậc đào tạo</label>
            <select id="dkhp-level" className="form-control" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="caodang">Cao đẳng chính quy</option>
              <option value="lienthong">Liên thông CĐ &amp; ĐH</option>
              <option value="trungcap">Trung cấp / CĐ 9+</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="dkhp-group">Khối ngành</label>
            <select id="dkhp-group" className="form-control" value={group} onChange={(e) => setGroup(e.target.value)}>
              <option value="ALL">Tất cả khối ngành</option>
              <option value="CNTT">Công nghệ thông tin</option>
              <option value="Điện - Điện tử">Điện - Điện tử</option>
              <option value="Kinh tế">Kinh tế - Logistics</option>
            </select>
          </div>
        </div>

        <div className="dkhp-table-wrap">
          <table className="dkhp-table">
            <thead>
              <tr><th>Mã ngành</th><th>Tên ngành</th><th>Chỉ tiêu</th><th>Danh hiệu</th><th>Đề cương PDF</th></tr>
            </thead>
            <tbody>
              {programs.map((p) => (
                <tr key={p.id}>
                  <td><strong>{p.code}</strong></td>
                  <td>{p.name}</td>
                  <td>{p.quota}</td>
                  <td>{p.degree}</td>
                  <td>
                    {p.pdf ? (
                      <a href={p.pdf} target="_blank" rel="noopener noreferrer" className="demo-chip">📄 PDF ↗</a>
                    ) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DkhpShell>
  );
}
