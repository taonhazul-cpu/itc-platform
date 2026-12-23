import Link from "next/link";

export function SiteFooter() {
  return (
    <footer>
      <section className="footer-top">
        <div className="container">
          <div className="row">
            <div className="col w-full xl:w-5/12">
              <div className="wrap">
                <div className="footer-brand">
                  <div className="Module Module-279">
                    <div className="ModuleContent">
                      <Link href="/">
                        <img src="/assets/images/logo-2.png" alt="ITC Logo" />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="Module Module-280">
                  <div className="ModuleContent">
                    <h3 className="sub-title text-center responsive-sub-title">
                      <span style={{ fontSize: 18 }}>
                        TRƯỜNG CAO ĐẲNG <br />
                        CÔNG NGHỆ THÔNG TIN&nbsp;TP. HỒ CHÍ MINH
                      </span>
                    </h3>
                    <ol>
                      <li>
                        <em className="fas fa-map-marker-alt" />
                        <p>
                          <strong>Địa chỉ: </strong>
                          <span>12 Trịnh Đình Thảo, Phường Tân Phú, Thành phố Hồ Chí Minh</span>
                        </p>
                      </li>
                      <li>
                        <div className="icon">
                          <img src="/assets/images/ico-3.png" alt="Phone" />
                        </div>
                        <p>
                          <strong>Phone</strong>
                          <span>(028) 397 349 83 - (028) 386 050 03</span>
                        </p>
                      </li>
                      <li>
                        <em className="fas fa-phone-alt phone" />
                        <p>
                          <strong>Hotline/Zalo:&nbsp;</strong>
                          <span>093 886 1080 - 097 500 5356 -&nbsp;096 690 2535</span>
                        </p>
                      </li>
                      <li>
                        <em className="fas fa-envelope" />
                        <p>
                          <strong>Email</strong>
                          <span>
                            info@itc.edu.vn
                            <br />
                            tuyensinh@itc.edu.vn
                          </span>
                        </p>
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            <div className="col w-full sm:w-1/2 xl:w-3/12">
              <div className="Module Module-281">
                <div className="ModuleContent">
                  <h3 className="sub-title">Cổng thông tin &amp; Phòng ban</h3>
                  <ul>
                    <li><Link href="/dkhp">Cổng Đăng ký học phần (ĐKHP)</Link></li>
                    <li><Link href="/dkhp/tra-cuu">Tra cứu Điểm &amp; Học phí</Link></li>
                    <li><Link href="/dkhp/chuong-trinh-dao-tao">Tra cứu Chương trình đào tạo</Link></li>
                    <li><Link href="/dkhp/van-bang">Tra cứu Số hiệu Văn bằng</Link></li>
                    <li><Link href="/tuyen-sinh">Tuyển sinh Cao đẳng 2027</Link></li>
                    <li><Link href="/dao-tao">Khoa Công nghệ Thông tin - Điện tử</Link></li>
                    <li><Link href="/dao-tao">Khoa Kinh tế</Link></li>
                    <li><Link href="/thong-bao">Thông báo học vụ &amp; Tin tức</Link></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col w-full sm:w-1/2 xl:w-4/12">
              <div className="Module Module-287">
                <div className="ModuleContent">
                  <h3 className="sub-title mb-4">Kết nối mạng xã hội</h3>
                </div>
              </div>
              <div className="footer-social-wrapp">
                <div className="Module Module-283">
                  <div className="ModuleContent">
                    <a href="https://www.facebook.com/itcportal247" target="_blank" rel="noopener noreferrer">
                      <img src="/assets/images/icon-1.png" alt="Facebook" />
                    </a>
                    <a href="https://www.youtube.com/channel/UCFqKot6Cj2-ztGXIeDsatJA" target="_blank" rel="noopener noreferrer">
                      <img src="/assets/images/icon-2.png" alt="YouTube" />
                    </a>
                    <a href="https://www.tiktok.com/@caodangcntt" target="_blank" rel="noopener noreferrer">
                      <img src="/assets/images/icon-3.png" alt="TikTok" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="footer-bottom">
        <div className="container">
          <div className="wrap-left">
            <div className="copyright">
              <div className="Module Module-284">
                <div className="ModuleContent">
                  <p>Copyright © 2026–2027 ITC — Trường Cao đẳng Công nghệ thông tin TP. Hồ Chí Minh (Mã trường: CDC).</p>
                </div>
              </div>
            </div>
            <div className="policy-nav">
              <div className="Module Module-285">
                <div className="ModuleContent">
                  <ul>
                    <li><Link href="/dkhp">Cổng ĐKHP</Link></li>
                    <li><Link href="/tuyen-sinh">Tuyển sinh</Link></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
