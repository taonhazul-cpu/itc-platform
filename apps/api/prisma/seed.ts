import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const pwHash = await bcrypt.hash("123456", 10);

  // Users
  const users = [
    { username: "CD26CT1101", role: "SinhVien", fullName: "Nguyễn Minh Khang", email: "cd26ct1101@itc.edu.vn" },
    { username: "CD25LG0215", role: "SinhVien", fullName: "Trần Thảo Vy", email: "cd25lg0215@itc.edu.vn" },
    { username: "GV001", role: "GiaoVien", fullName: "ThS. Nguyễn Văn An", email: "gv001@itc.edu.vn" }
  ];
  for (const u of users) {
    await prisma.user.upsert({
      where: { username: u.username },
      update: {},
      create: { ...u, passwordHash: pwHash }
    });
  }

  // Programs (clear & insert)
  await prisma.program.deleteMany();
  await prisma.program.createMany({
    data: [
      { level: "caodang", code: "6480201", name: "Công nghệ thông tin", quota: 360, english: "A2", it: "Không", degree: "Kỹ sư thực hành", faculty: "CNTT - ĐT", group: "CNTT", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/1_%20CTDT%20CNTT%20_CD.pdf" },
      { level: "caodang", code: "6480201", name: "Công nghệ thông tin (Chất lượng cao)", quota: 360, english: "B1", it: "IC3", degree: "Kỹ sư thực hành", faculty: "CNTT - ĐT", group: "CNTT", clc: true, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/caodang/CTDT_CNTT_CLC_CD.pdf" },
      { level: "caodang", code: "6480207", name: "Lập trình máy tính", quota: 60, english: "A2", it: "Không", degree: "Kỹ sư thực hành", faculty: "CNTT - ĐT", group: "CNTT", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/CTDT_NG%C3%80NH%20L%E1%BA%ACP%20TR%C3%8CNH%20M%C3%81Y%20T%C3%8DNH.pdf" },
      { level: "caodang", code: "6210402", name: "Thiết kế đồ họa", quota: 115, english: "A2", it: "CC UD THCB", degree: "Kỹ sư thực hành", faculty: "CNTT - ĐT", group: "CNTT", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/01_%20CTDT%20TKDH_CD.pdf" },
      { level: "caodang", code: "6480104", name: "Mạng máy tính và truyền thông dữ liệu", quota: 60, english: "A2", it: "Không", degree: "Kỹ sư thực hành", faculty: "CNTT - ĐT", group: "CNTT", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/CTDT%20TTMMT_2.pdf" },
      { level: "caodang", code: "6320201", name: "Hệ thống thông tin", quota: 60, english: "A2", it: "Không", degree: "Cử nhân thực hành", faculty: "CNTT - ĐT", group: "CNTT", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/02_%20CTDT%20HTTT_CD.pdf" },
      { level: "caodang", code: "6510305", name: "Công nghệ kỹ thuật điều khiển và tự động hóa", quota: 40, english: "A2", it: "CC UD THCB", degree: "Kỹ sư thực hành", faculty: "CNTT - ĐT", group: "Điện - Điện tử", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/2_%20CTDT%20CNKTDKTDH_CD.pdf" },
      { level: "caodang", code: "6340113", name: "Logistics và quản lý chuỗi cung ứng", quota: 60, english: "A2", it: "CC UD THCB", degree: "Cử nhân thực hành", faculty: "Kinh tế", group: "Kinh tế", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/03_%20CTDT%20LOGISTICS%20_CD.pdf" },
      { level: "caodang", code: "6340404", name: "Quản trị kinh doanh", quota: 100, english: "A2", it: "CC UD THCB", degree: "Cử nhân thực hành", faculty: "Kinh tế", group: "Kinh tế", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/04_%20CTDT%20QTKD_CD.pdf" },
      { level: "caodang", code: "6340116", name: "Marketing", quota: 60, english: "A2", it: "CC UD THCB", degree: "Cử nhân thực hành", faculty: "Kinh tế", group: "Kinh tế", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/CT%C4%90T_NG%C3%80NH%20MARKETTING.pdf" },
      { level: "caodang", code: "6340301", name: "Kế toán", quota: 40, english: "A2", it: "CC UD THCB", degree: "Cử nhân thực hành", faculty: "Kinh tế", group: "Kinh tế", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/03_%20CTDT%20KT_CD.pdf" },
      { level: "lienthong", code: "6480201", name: "Công nghệ thông tin (Liên thông CĐ & ĐH UIT)", quota: 360, english: "A2", it: "Không", degree: "Kỹ sư thực hành", faculty: "CNTT-ĐT", group: "CNTT", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/lienthong/CTDT%20CNTT_LTCD.pdf" },
      { level: "lienthong", code: "6340113", name: "Logistics và quản lý chuỗi cung ứng (Liên thông)", quota: 60, english: "A2", it: "CC UD CNTT CB", degree: "Cử nhân thực hành", faculty: "Kinh tế", group: "Kinh tế", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/lienthong/CTDT%20LOGISTICS_LTCD.pdf" },
      { level: "trungcap", code: "5480205", name: "Tin học ứng dụng", quota: 40, english: "A1", it: "Không", degree: "Trung cấp / CĐ 9+", faculty: "CNTT - ĐT", group: "CNTT", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/03_%20CTDT%20THUD_TC.pdf" },
      { level: "trungcap", code: "5340302", name: "Kế toán doanh nghiệp", quota: 20, english: "A1", it: "Không", degree: "Trung cấp / CĐ 9+", faculty: "Kinh tế", group: "Kinh tế", clc: false, pdf: "https://itc.edu.vn/Data/Sites/1/media/dambaochatluong/CTDT/01_%20CTDT%20KTDN_TC.pdf" }
    ]
  });

  // Articles (Unified ITC + DKHP)
  const articles = [
    { slug: "tb-1", type: "ThongBao", category: "hoc-vu", title: "Thông báo đăng ký thi lần 2 các lớp ban ngày học kỳ 1 năm học 2026 - 2027", dept: "Phòng Khảo thí - ĐBCL", date: "12/2026", image: "/assets/images/thong-bao-(6).jpg", summary: "Sinh viên các lớp ban ngày đủ điều kiện dự thi lần 2 học kỳ 1 năm học 2026 - 2027 thực hiện đăng ký trực tuyến trên cổng ĐKHP theo thời gian quy định." },
    { slug: "tb-2", type: "ThongBao", category: "hoc-vu", title: "Thông báo đăng ký môn học lớp CD26CT11 học kỳ 2 năm học 2026 - 2027", dept: "Phòng Đào tạo", date: "12/2026", image: "/assets/images/thong-bao-(9).png", summary: "Phòng Đào tạo thông báo kế hoạch đăng ký môn học học kỳ 2 năm học 2026 - 2027 dành cho sinh viên lớp CD26CT11." },
    { slug: "tb-3", type: "ThongBao", category: "hoc-vu", title: "Thông báo nộp hồ sơ xét tốt nghiệp năm 2027", dept: "Phòng Tuyển sinh & Đào tạo", date: "12/2026", image: "/assets/images/thong-bao-(7).jpg", summary: "Sinh viên đủ điều kiện xét công nhận tốt nghiệp các đợt năm 2027 hoàn thiện hồ sơ và nộp về Phòng Đào tạo đúng hạn." },
    { slug: "tb-8", type: "ThongBao", category: "hoc-vu", title: "Thông báo nộp học phí hệ Cao đẳng, Liên thông cao đẳng và Trung cấp khóa 26 học kỳ 2 năm học 2026 - 2027", dept: "Phòng Kế hoạch - Tài chính", date: "12/2026", image: "/assets/images/thong-bao-(5).jpg", summary: "Sinh viên khóa 26 thực hiện thanh toán học phí trực tuyến qua cổng hocphi.itc.edu.vn hoặc chuyển khoản theo hướng dẫn." },
    { slug: "sv-2", type: "TinTuc", category: "sinh-vien", title: "Ngày hội Việc làm Tết 2027 - Kết nối doanh nghiệp, mở cơ hội việc làm cho sinh viên ITC", dept: "Tin sinh viên", date: "12/2026", image: "/assets/images/vieclamtet_2027-(1).jpg", summary: "Hàng trăm vị trí thực tập và việc làm bán thời gian, toàn thời gian dịp Tết 2027 được các doanh nghiệp đối tác mang đến trực tiếp cho sinh viên." },
    { slug: "sk-4", type: "TinTuc", category: "su-kien", title: "Liên thông Đại học UIT ngay tại ITC: Tiếp nối hành trình chinh phục tri thức", dept: "Sự kiện Nhà trường", date: "11/2026", image: "/assets/images/tangqua_uit-(1).jpg", summary: "Chương trình liên kết đào tạo giữa ITC và Trường ĐH Công nghệ Thông tin (ĐHQG TP.HCM) giúp sinh viên học liên thông thuận lợi ngay tại cơ sở." },
    { slug: "120", type: "TinTuc", category: "huong-nghiep", title: "Lập trình windows form với controls cơ bản", dept: "Khoa CNTT - ĐT", date: "09/11/2025", image: "/dkhp/Upload/Img_tool/student.jpg", summary: "Hướng dẫn thực hành xây dựng ứng dụng Windows Form với các controls cơ bản dành cho sinh viên ngành Công nghệ thông tin." },
    { slug: "119", type: "ThongBao", category: "hoc-vu", title: "Thông báo về việc nhắc nhở HSSV thực hiện nghiêm túc giờ giấc học tập", dept: "Phòng Đào tạo", date: "09/11/2025", image: "/dkhp/Upload/Img_tool/student.jpg", summary: "Phòng Đào tạo nhắc nhở học sinh, sinh viên chấp hành đúng thời gian lên lớp và nội quy học tập tại cơ sở 12 Trịnh Đình Thảo." }
  ];
  for (const a of articles) {
    await prisma.article.upsert({
      where: { slug: a.slug },
      update: a,
      create: a
    });
  }

  // Students + Grades + Tuitions
  await prisma.student.deleteMany();
  await prisma.student.create({
    data: {
      msv: "CD26CT1101",
      hoTen: "Nguyễn Minh Khang",
      ngaySinh: "15/08/2008",
      noiSinh: "TP. Hồ Chí Minh",
      lop: "CD26CT11",
      loaiDaoTao: "Chính quy",
      bacDaoTao: "Cao đẳng",
      nganh: "Công nghệ thông tin (6480201)",
      grades: {
        create: [
          { maHP: "IT101", tenHP: "Nhập môn Công nghệ thông tin", tinChi: 3, diemQT: 8.5, diemThi: 8.0, tongKet: 8.2, xepLoai: "Giỏi" },
          { maHP: "IT102", tenHP: "Cơ sở lập trình C/C++", tinChi: 4, diemQT: 9.0, diemThi: 8.5, tongKet: 8.7, xepLoai: "Giỏi" },
          { maHP: "IT105", tenHP: "Thiết kế Web cơ bản (HTML/CSS/JS)", tinChi: 3, diemQT: 9.0, diemThi: 9.0, tongKet: 9.0, xepLoai: "Xuất sắc" },
          { maHP: "EN101", tenHP: "Tiếng Anh cơ bản 1", tinChi: 3, diemQT: 7.5, diemThi: 7.5, tongKet: 7.5, xepLoai: "Khá" }
        ]
      },
      tuitions: {
        create: [
          { hocKy: "HK1 (2026 - 2027)", phaiDong: "7.800.000 đ", daDong: "7.800.000 đ", conNo: "0 đ", trangThai: "Đã hoàn thành" },
          { hocKy: "HK2 (2026 - 2027)", phaiDong: "8.200.000 đ", daDong: "0 đ", conNo: "8.200.000 đ", trangThai: "Chờ đóng (Hạn 15/01/2027)" }
        ]
      }
    }
  });

  await prisma.student.create({
    data: {
      msv: "CD25LG0215",
      hoTen: "Trần Thảo Vy",
      ngaySinh: "22/03/2007",
      noiSinh: "Đồng Nai",
      lop: "CD25LG02",
      loaiDaoTao: "Chính quy",
      bacDaoTao: "Cao đẳng",
      nganh: "Logistics và quản lý chuỗi cung ứng (6340113)",
      grades: {
        create: [
          { maHP: "LG201", tenHP: "Quản trị chuỗi cung ứng toàn cầu", tinChi: 3, diemQT: 8.5, diemThi: 8.5, tongKet: 8.5, xepLoai: "Giỏi" },
          { maHP: "LG204", tenHP: "Vận tải và giao nhận hàng hóa", tinChi: 3, diemQT: 8.0, diemThi: 7.5, tongKet: 7.7, xepLoai: "Khá" }
        ]
      },
      tuitions: {
        create: [
          { hocKy: "HK1 (2026 - 2027)", phaiDong: "7.600.000 đ", daDong: "7.600.000 đ", conNo: "0 đ", trangThai: "Đã hoàn thành" }
        ]
      }
    }
  });

  // Diplomas
  const diplomas = [
    { soHieu: "CD123456", hoTen: "Lê Hoàng Nam", ngaySinh: "10/05/2004", nganh: "Công nghệ thông tin", bac: "Cao đẳng chính quy", xepLoai: "Giỏi", namTotNghiep: "2026", soQuyetDinh: "412/QĐ-ITC ngày 18/10/2026" },
    { soHieu: "ITC2026001", hoTen: "Phạm Ngọc Anh", ngaySinh: "02/11/2004", nganh: "Thiết kế đồ họa", bac: "Cao đẳng chính quy", xepLoai: "Xuất sắc", namTotNghiep: "2026", soQuyetDinh: "412/QĐ-ITC ngày 18/10/2026" }
  ];
  for (const d of diplomas) {
    await prisma.diploma.upsert({
      where: { soHieu: d.soHieu },
      update: d,
      create: d
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
