const lopphu = document.getElementById("lopphu");
const banhnutgiohang = document.getElementById("banhnutgiohang");
const khungdangnhap = document.getElementById("khungdangnhap");
const danhsachgiohang = document.getElementById("danhsachgiohang");
const tongphu = document.getElementById("tongphu");
let giohang = [];
let giamgia = 0;

function formatMoney(value) {
  return new Intl.NumberFormat("vi-VN").format(value) + "₫";
}

function closePanels() {
  lopphu?.classList.remove("dangmo");
  banhnutgiohang?.classList.remove("dangmo");
  khungdangnhap?.classList.remove("dangmo");
}

document.querySelectorAll("[data-open-cart]").forEach((nut) => {
  nut.addEventListener("click", () => {
    lopphu?.classList.add("dangmo");
    banhnutgiohang?.classList.add("dangmo");
  });
});

document.querySelectorAll("[data-close-cart]").forEach((nut) => {
  nut.addEventListener("click", closePanels);
});

document.querySelectorAll("[data-open-login]").forEach((nut) => {
  nut.addEventListener("click", (sukien) => {
    sukien.preventDefault();
    lopphu?.classList.add("dangmo");
    khungdangnhap?.classList.add("dangmo");
  });
});

document.querySelectorAll("[data-close-login]").forEach((nut) => {
  nut.addEventListener("click", closePanels);
});
lopphu?.addEventListener("click", closePanels);

function renderCart() {
  document.querySelectorAll(".soluonggiohang").forEach((element) => {
    element.textContent = giohang.length;
  });

  if (!danhsachgiohang) return;
  if (!giohang.length) {
    danhsachgiohang.innerHTML = '<div class="giohangtrong">Giỏ hàng của bạn đang trống</div>';
    tongphu.textContent = "0₫";
    return;
  }

  danhsachgiohang.innerHTML = giohang.map((sanpham, index) => `
    <div class="motagiohang">
      <img src="${sanpham.image}" alt="${sanpham.name}">
      <div><h4>${sanpham.name}</h4><p>Size 39 · 1 sản phẩm</p><strong>${formatMoney(sanpham.price)}</strong></div>
      <button class="nudong" data-remove="${index}" aria-label="Xóa">×</button>
    </div>
  `).join("");

  const tongtien = giohang.reduce((sum, sanpham) => sum + sanpham.price, 0);
  tongphu.textContent = formatMoney(tongtien - giamgia);
  danhsachgiohang.querySelectorAll("[data-remove]").forEach((nut) => {
    nut.addEventListener("click", () => {
      giohang.splice(Number(nut.dataset.remove), 1);
      renderCart();
    });
  });
}

document.querySelectorAll(".nutthemnhanh").forEach((nut) => {
  nut.addEventListener("click", () => {
    const the = nut.closest(".thesanpham");
    giohang.push({
      name: the.dataset.name,
      price: Number(the.dataset.price),
      image: the.dataset.image
    });
    renderCart();
    lopphu?.classList.add("dangmo");
    banhnutgiohang?.classList.add("dangmo");
  });
});

document.getElementById("applyVoucher")?.addEventListener("click", () => {
  const code = document.getElementById("voucherInput").value.trim().toUpperCase();
  if (code === "STRIDE10" && giohang.length) {
    const tongphu = giohang.reduce((sum, sanpham) => sum + sanpham.price, 0);
    giamgia = Math.round(tongphu * 0.1);
  } else {
    giamgia = 0;
  }
  renderCart();
});

document.querySelectorAll(".kichthuoc").forEach((nut) => {
  nut.addEventListener("click", () => nut.classList.toggle("dangchon"));
});

document.querySelectorAll('input[name="thuonghieu"]').forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    const thuonghieudangchon = [...document.querySelectorAll('input[name="thuonghieu"]:checked')]
      .map((sanpham) => sanpham.value);
    document.querySelectorAll(".thesanpham").forEach((the) => {
      the.style.display = !thuonghieudangchon.length || thuonghieudangchon.includes(the.dataset.brand) ? "" : "none";
    });
  });
});

const nhoaptimkiemai = document.getElementById("nhoaptimkiemai");
const ketquatimkiemai = document.getElementById("ketquatimkiemai");

function searchAI() {
  if (!nhoaptimkiemai || !ketquatimkiemai) return;
  const query = nhoaptimkiemai.value.trim();
  ketquatimkiemai.classList.add("dangmo");
  ketquatimkiemai.innerHTML = query
    ? `<p>AI tìm kiếm: “${query}”</p><p>Đang lọc sản phẩm còn hàng theo size, màu và mức giá phù hợp...</p>`
    : '<p>Ví dụ: “Tìm giày chạy bộ nữ màu trắng size 38 dưới 2 triệu”</p>';
}

document.getElementById("nuttimkiem")?.addEventListener("click", searchAI);
nhoaptimkiemai?.addEventListener("keydown", (sukien) => {
  if (sukien.key === "Enter") searchAI();
});

document.addEventListener("click", (sukien) => {
  if (!sukien.target.closest(".timkiemai") && ketquatimkiemai) {
    ketquatimkiemai.classList.remove("dangmo");
  }
});

renderCart();
