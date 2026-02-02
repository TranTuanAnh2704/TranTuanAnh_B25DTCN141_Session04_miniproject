let soLanDangNhap = 0;
let daDangNhap = false;

do {
  let tenDangNhap = prompt("Mời bạn nhập tài khoản:");
  let matKhau = prompt("Mời bạn nhập mật khẩu:");

  if (tenDangNhap === "admin" && matKhau === "12345") {
    alert("Đăng nhập thành công!");
    daDangNhap = true;
  } else {
    soLanDangNhap++;
    let conLai = 3 - soLanDangNhap;

    if (tenDangNhap !== "admin" && matKhau !== "12345") {
      alert(`Sai cả tài khoản và mật khẩu! Bạn còn ${conLai} lần thử.`);
    } else if (tenDangNhap !== "admin") {
      alert(`Sai tài khoản! Bạn còn ${conLai} lần thử.`);
    } else {
      alert(`Sai mật khẩu! Bạn còn ${conLai} lần thử.`);
    }
  }
} while (soLanDangNhap < 3 && !daDangNhap);

if (!daDangNhap) {
  alert("Tài khoản đã bị khóa do nhập sai quá 3 lần!");
} else {
  let luaChon;

  do {
    let menu = "--- HỆ THỐNG QUẢN TRỊ THƯ VIỆN ---\n";
    menu += "1. Phân loại mã số sách (Chẵn/Lẻ)\n";
    menu += "2. Thiết kế sơ đồ kho sách (Dạng lưới)\n";
    menu += "3. Dự toán phí bảo trì sách theo năm\n";
    menu += "4. Tìm mã số sách may mắn\n";
    menu += "5. Thoát\n";
    menu += "Vui lòng nhập lựa chọn của bạn (1-5):";

    luaChon = Number(prompt(menu));

    if (luaChon === 1) {
      let tongSach = 0;
      let sachChan = 0;
      let sachLe = 0;
      let maSach;

      alert("Nhập các mã số sách (Nhập 0 để dừng lại):");

      do {
        maSach = Number(prompt("Nhập mã số sách:"));

        if (isNaN(maSach)) {
          alert("Vui lòng nhập số nguyên hợp lệ!");
        } else if (maSach !== 0) {
          tongSach++;
          if (maSach % 2 === 0) {
            sachChan++;
          } else {
            sachLe++;
          }
        }
      } while (maSach !== 0);

      console.log("--- Kết quả phân loại mã sách ---");
      console.log(`- Tổng số lượng mã sách đã nhập: ${tongSach}`);
      console.log(`- Số mã chẵn (Sách khoa học): ${sachChan}`);
      console.log(`- Số mã lẻ (Sách nghệ thuật): ${sachLe}`);
      alert("Đã phân loại xong! Xem kết quả tại Console (F12).");
    } else if (luaChon === 2) {
      let soHang = Number(prompt("Nhập số hàng của kho:"));
      let soCot = Number(prompt("Nhập số cột của kho:"));

      if (isNaN(soHang) || isNaN(soCot) || soHang <= 0 || soCot <= 0) {
        alert("Số hàng và cột phải là số dương!");
      } else {
        console.log(`--- Bản đồ kho sách (${soHang}x${soCot}) ---`);
        for (let i = 1; i <= soHang; i++) {
          let boCucHang = "";
          for (let j = 1; j <= soCot; j++) {
            let viTri = `[${i}-${j}]`;
            if (i === j) {
              viTri += "(Kệ ưu tiên)";
            }
            boCucHang += viTri + "  ";
          }
          console.log(boCucHang);
        }
        alert("Đã in bản đồ kho ra Console (F12).");
      }
    } else if (luaChon === 3) {
      let soLuong = Number(prompt("Nhập số lượng sách hiện có:"));
      let phiBaoTriHienTai = Number(
        prompt("Nhập phí bảo trì cho 1 cuốn (VNĐ):"),
      );
      let soNam = Number(prompt("Nhập số năm dự toán:"));

      if (isNaN(soLuong) || isNaN(phiBaoTriHienTai) || isNaN(soNam)) {
        alert("Dữ liệu nhập vào phải là số!");
      } else {
        console.log("--- Dự toán phí bảo trì sách theo năm ---");
        for (let nam = 1; nam <= soNam; nam++) {
          let tongChiPhi = soLuong * phiBaoTriHienTai;
          console.log(
            `Năm ${nam}: ${tongChiPhi.toLocaleString()} VNĐ (Đơn giá: ${phiBaoTriHienTai.toFixed(0)}/cuốn)`,
          );
          phiBaoTriHienTai = phiBaoTriHienTai * 1.1;
        }
        alert("Đã hoàn thành bảng dự toán tại Console.");
      }
    } else if (luaChon === 4) {
      let soCanKiemTra = Number(
        prompt("Bạn muốn kiểm tra các mã sách từ 1 đến bao nhiêu? (Nhập N):"),
      );

      if (isNaN(soCanKiemTra) || soCanKiemTra <= 0) {
        alert("Vui lòng nhập số N dương!");
      } else {
        let demMayMan = 0;
        let danhSachMayMan = "";

        console.log(
          "--- Danh sách mã sách may mắn (Bội số của 3, không chia hết cho 5) ---",
        );
        for (let i = 1; i <= soCanKiemTra; i++) {
          if (i % 3 === 0 && i % 5 !== 0) {
            danhSachMayMan += i + " ";
            demMayMan++;
          }
        }

        if (danhSachMayMan === "") {
          console.log("Không có mã nào thỏa mãn.");
        } else {
          console.log(danhSachMayMan);
        }
        console.log(`=> Tổng cộng có ${demMayMan} mã may mắn.`);
        alert(`Tìm thấy ${demMayMan} mã may mắn. Xem chi tiết tại Console.`);
      }
    } else if (luaChon === 5) {
      alert("Hệ thống đang đăng xuất... Hẹn gặp lại!");
    } else {
      alert("Lựa chọn không hợp lệ, vui lòng thử lại!");
    }
  } while (luaChon !== 5);
}
