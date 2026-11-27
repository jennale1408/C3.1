function tinhLaiDon(soTienVay, laiSuatNam, soNam) {
    let r = laiSuatNam / 100;

    let tienLai = soTienVay * r * soNam;
    
    let tongTienPhaiTra = soTienVay + tienLai;
    
    return {
        tienLai: tienLai,
        tongTienPhaiTra: tongTienPhaiTra
    };
}

let soTienVay = 100000000;  
let laiSuatNam = 8;        
let soNam = 3;             

let ketQua = tinhLaiDon(soTienVay, laiSuatNam, soNam);

console.log("=== KẾT QUẢ TÍNH LÃI ĐƠN ===");
console.log(`Số tiền vay ban đầu: ${soTienVay.toLocaleString('vi-VN')} VNĐ`);
console.log(`Lãi suất: ${laiSuatNam}%/năm`);
console.log(`Thời gian vay: ${soNam} năm`);
console.log("----------------------------");
console.log(`Tiền lãi phát sinh: ${ketQua.tienLai.toLocaleString('vi-VN')} VNĐ`);
console.log(`Tổng số tiền phải trả sau ${soNam} năm: ${ketQua.tongTienPhaiTra.toLocaleString('vi-VN')} VNĐ`);
