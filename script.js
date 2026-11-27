document.addEventListener("DOMContentLoaded", function() {
    let btn = document.getElementById("btnTinh");

    btn.addEventListener("click", function() {
       
        let soTienVay = parseFloat(document.getElementById("soTienVay").value);
        let laiSuatNam = parseFloat(document.getElementById("laiSuat").value);
        let soNam = parseFloat(document.getElementById("soNam").value);

        // 2. Kiểm tra nếu chưa nhập hoặc nhập sai định dạng
        if (isNaN(soTienVay) || isNaN(laiSuatNam) || isNaN(soNam)) {
            document.getElementById("result").innerHTML = "<b style='color:red;'>Vui lòng nhập đầy đủ các số liệu hợp lệ!</b>";
            return;
        }

        // 3. Tính toán theo công thức lãi đơn
        let r = laiSuatNam / 100;
        let tienLai = soTienVay * r * soNam;
        let tongTienPhaiTra = soTienVay + tienLai;

        // 4. Ghi kết quả trực tiếp ra thẻ <div id="result"> trên trang web
        document.getElementById("result").innerHTML = `
            <h3>KẾT QUẢ TÍNH LÃI VAY</h3>
            <p><b>Số tiền vay gốc:</b> ${soTienVay.toLocaleString('vi-VN')} VNĐ</p>
            <p><b>Tiền lãi phát sinh:</b> ${tienLai.toLocaleString('vi-VN')} VNĐ</p>
            <p><b>Tổng số tiền phải trả sau ${soNam} năm:</b> <span style="color:red; font-weight:bold;">${tongTienPhaiTra.toLocaleString('vi-VN')} VNĐ</span></p>
        `;
    });
});