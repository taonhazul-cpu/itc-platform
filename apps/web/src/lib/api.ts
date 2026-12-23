export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export interface ProgramItem {
  id: number;
  level: string;
  code: string;
  name: string;
  quota: number;
  english: string;
  it: string;
  degree: string;
  faculty: string;
  group: string;
  clc: boolean;
  pdf: string;
}

export interface ArticleItem {
  id: number;
  slug: string;
  type: string;
  category: string;
  title: string;
  dept: string;
  date: string;
  image: string;
  summary: string;
  url: string;
}

export interface StudentRecord {
  msv: string;
  hoTen: string;
  ngaySinh: string;
  noiSinh: string;
  lop: string;
  loaiDaoTao: string;
  bacDaoTao: string;
  nganh: string;
  grades: Array<{
    id: number;
    maHP: string;
    tenHP: string;
    tinChi: number;
    diemQT: number;
    diemThi: number;
    tongKet: number;
    xepLoai: string;
  }>;
  tuitions: Array<{
    id: number;
    hocKy: string;
    phaiDong: string;
    daDong: string;
    conNo: string;
    trangThai: string;
  }>;
}

export interface DiplomaRecord {
  soHieu: string;
  hoTen: string;
  ngaySinh: string;
  nganh: string;
  bac: string;
  xepLoai: string;
  namTotNghiep: string;
  soQuyetDinh: string;
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {})
    }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `API error ${res.status}`);
  }
  return data as T;
}
