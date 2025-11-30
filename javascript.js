function themTin() {
  let tieude = document.getElementById("tieude").value.trim();
  let noidung = document.getElementById("noidung").value.trim();
  let hinhanh = document.getElementById("hinhanh").value; // từ combobox

  if (tieude === "" || noidung === "") {
    alert("Vui lòng nhập đầy đủ tiêu đề và nội dung!");
    return;
  }

  // Nếu không chọn ảnh → dùng ảnh mặc định
  if (hinhanh === "") {
    hinhanh = "./picture/default.png"; // bạn có thể thêm ảnh mặc định
  }

  let div = document.createElement("div");
  div.className = "news";

  div.innerHTML = `
      <img src="${hinhanh}">
      <div>
        <h3>${tieude}</h3>
        ${noidung}
      </div>
    `;

  document.querySelector(".news-list").prepend(div);

  // Reset ô nhập
  document.getElementById("tieude").value = "";
  document.getElementById("noidung").value = "";
  document.getElementById("hinhanh").value = "";
}
