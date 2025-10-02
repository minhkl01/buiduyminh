const lights = document.querySelectorAll(".light");
const changeBtn = document.getElementById("change-btn");
const car = document.getElementById("car");

let current = 0;
let isGreen = false;

function changeLight() {
  // Tắt tất cả đèn
  lights.forEach(light => light.classList.remove("active"));

  // Bật đèn hiện tại
  lights[current].classList.add("active");

  // Cập nhật trạng thái đèn
  const lightClass = lights[current].classList;
  isGreen = lightClass.contains("green");

  // Gọi hành động xe
  handleCar();

  // Chuyển sang đèn kế tiếp
  current = (current + 1) % lights.length;
}

function handleCar() {
  if (isGreen) {
    // Nếu đèn xanh → xe chạy qua khỏi khung
    car.style.left = "600px";

    // Sau 2.5s, đưa xe về vị trí ban đầu (mô phỏng xe mới)
    setTimeout(() => {
      car.style.transition = "none"; // tắt animation để reset nhanh
      car.style.left = "0px";

      // Kích hoạt lại transition để lần sau xe chạy mượt
      setTimeout(() => {
        car.style.transition = "left 2s linear";
      }, 50);
    }, 2500);
  } else {
    // Nếu không phải đèn xanh → xe dừng lại trước vạch
    car.style.left = "170px";
  }
}

// Bắt sự kiện nút bấm
changeBtn.addEventListener("click", changeLight);

// Bật đèn đỏ ban đầu
changeLight();
