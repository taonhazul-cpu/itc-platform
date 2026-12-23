"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "./AuthContext";

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchKw, setSearchKw] = useState("");

  const isDkhp = pathname.startsWith("/dkhp");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = searchKw.trim();
    if (!q) {
      router.push("/thong-bao");
      return;
    }
    router.push(`/dkhp/tra-cuu?msv=${encodeURIComponent(q)}`);
  }

  return (
    <header>
      <section className="header-site">
        <div className="container">
          <div className="header-w-left">
            <div className="nav-brand">
              <div className="Module Module-270">
                <div className="ModuleContent">
                  <Link href="/" aria-label="Trang chủ ITC">
                    <img src="/assets/images/logo.png" alt="Logo ITC" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="header-w-right">
            <div className="header-w-top">
              <div className="top-navigation">
                <div className="Module Module-271">
                  <div className="ModuleContent">
                    <ul>
                      <li>
                        <Link href="/tuyen-sinh" title="Tư vấn hướng nghiệp">Tư vấn hướng nghiệp</Link>
                      </li>
                      <li>
                        <Link href="/dkhp" title="Cổng ĐKHP">Cổng ĐKHP</Link>
                      </li>
                      <li>
                        {user ? (
                          <span style={{ fontSize: 13, fontWeight: 600, color: "#1D2865" }}>
                            👤 {user.username}{" "}
                            <button
                              type="button"
                              onClick={logout}
                              style={{ background: "none", border: "none", color: "#d95314", textDecoration: "underline", cursor: "pointer", fontSize: 12 }}
                            >
                              (Đăng xuất)
                            </button>
                          </span>
                        ) : (
                          <Link href="/dkhp" title="Đăng nhập sinh viên">Đăng nhập SV</Link>
                        )}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="hotline-wrap">
                <div className="Module Module-272">
                  <div className="ModuleContent">
                    <span style={{ fontSize: 18 }}>
                      <a href="tel:0938861080">
                        <em className="fas fa-phone-alt" />
                        <span>
                          Hotline / ZALO:&nbsp;<strong>093 886 1080</strong>
                        </span>
                      </a>
                    </span>
                  </div>
                </div>
              </div>

              <div className="search-wrapper">
                <div className="Module Module-273">
                  <form className="searchbox" onSubmit={handleSearch}>
                    <input
                      type="text"
                      title="Tìm kiếm"
                      className="searchinput"
                      autoComplete="off"
                      placeholder="Tra cứu MSV / Tìm kiếm"
                      value={searchKw}
                      onChange={(e) => setSearchKw(e.target.value)}
                    />
                    <button type="submit" className="searchbutton" aria-label="Tìm kiếm">
                      <em className="fas fa-search" />
                    </button>
                  </form>
                </div>
              </div>
            </div>

            <div className="header-w-bottom">
              <div className="header-register" />
              <div className={`navbar-primary-menu ${mobileOpen ? "active" : ""}`}>
                <div className="Module Module-274">
                  <div className="ModuleContent">
                    <ul className="nav">
                      <li className={`nav-link ${pathname === "/" ? "active" : ""}`}>
                        <Link href="/" title="Trang chủ">
                          <em className="fas fa-house" />
                        </Link>
                      </li>

                      <li className={`nav-link depth-1 ${pathname === "/tuyen-sinh" ? "active" : ""}`}>
                        <div className="title">
                          <Link href="/tuyen-sinh" title="Tuyển sinh">Tuyển sinh</Link>
                          <em className="fas fa-chevron-down" />
                        </div>
                        <div className="depth-wrap wrapper">
                          <ul>
                            <li><Link href="/tuyen-sinh" title="Tuyển sinh 2027">Tuyển sinh 2027</Link></li>
                            <li><Link href="/tuyen-sinh#dang-ky" title="Đăng ký xét tuyển">Đăng ký xét tuyển Online</Link></li>
                          </ul>
                        </div>
                      </li>

                      <li className={`nav-link ${pathname === "/dao-tao" ? "active" : ""}`}>
                        <Link href="/dao-tao" title="Đào tạo">Đào tạo</Link>
                      </li>

                      <li className={`nav-link depth-1 ${isDkhp ? "active" : ""}`}>
                        <div className="title">
                          <Link href="/dkhp" title="Sinh viên & ĐKHP">Sinh viên (ĐKHP)</Link>
                          <em className="fas fa-chevron-down" />
                        </div>
                        <div className="depth-wrap wrapper">
                          <ul>
                            <li><Link href="/dkhp" title="Đăng ký học phần">Cổng Đăng ký học phần</Link></li>
                            <li><Link href="/dkhp/tra-cuu" title="Xem lịch học & điểm">Tra cứu Điểm &amp; Học phí</Link></li>
                            <li><Link href="/dkhp/chuong-trinh-dao-tao" title="Khung CTĐT">Chương trình đào tạo</Link></li>
                            <li><Link href="/dkhp/van-bang" title="Tra cứu văn bằng">Tra cứu văn bằng</Link></li>
                            <li><a href="https://hocphi.itc.edu.vn/" target="_blank" rel="noopener noreferrer">Thanh toán học phí Online ↗</a></li>
                            <li><a href="https://vieclam.itc.edu.vn/" target="_blank" rel="noopener noreferrer">Việc làm sinh viên ↗</a></li>
                          </ul>
                        </div>
                      </li>

                      <li className={`nav-link depth-1 ${pathname === "/thong-bao" ? "active" : ""}`}>
                        <div className="title">
                          <Link href="/thong-bao" title="Thông tin">Thông tin</Link>
                          <em className="fas fa-chevron-down" />
                        </div>
                        <div className="depth-wrap wrapper">
                          <ul>
                            <li><Link href="/dkhp/thong-bao" title="Thông báo học vụ">Thông báo học vụ</Link></li>
                            <li><Link href="/dkhp/tin-tuc" title="Tin sinh viên & sự kiện">Tin tức - Sự kiện</Link></li>
                            <li><Link href="/thong-bao" title="Tất cả tin tức">Tất cả tin tức &amp; thông báo</Link></li>
                          </ul>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="language-wrapper">
                <div className="Module Module-275">
                  <div className="current-language">
                    <div className="icon">
                      <img src="/assets/images/vn.gif" alt="VN" />
                    </div>
                    <div className="wrap">
                      <span>VN</span>
                      <em className="fas fa-caret-down" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="main-menu-toggle" onClick={() => setMobileOpen((v) => !v)}>
              <div className={`hamburger hamburger--elastic ${mobileOpen ? "is-active" : ""}`}>
                <div className="hamburger-box">
                  <div className="hamburger-inner" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </header>
  );
}
