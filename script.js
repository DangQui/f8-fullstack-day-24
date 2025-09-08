const stackCards = document.querySelector(".stack-cards");
const btnRegularDislike = document.querySelector(".dislike-regular-btn");
const btnSolidDislike = document.querySelector(".dislike-solid-btn");
const btnRegularLike = document.querySelector(".like-regular-btn");
const btnSolidLike = document.querySelector(".like-solid-btn");

let isDragging = false; // Biến kiểm tra "kéo" ảnh
let startX = 0; // Vị trí X lúc bắt đầu kéo
let lastX = 0; // Vị trí X mới nhất khi kéo
let currentCard = null; // Card đang được kéo

// Khoảng cách thể bay ra ngoài khi swipe
const FLY_X = 480;
const FLY_Y = 80;

btnSolidLike.style.display = "none";
btnSolidLike.style.color = "red";
btnSolidDislike.style.display = "none";

// Hàm xử lý lấy thẻ ở trên cùng
function getTopCard() {
  const list = stackCards.querySelectorAll(".card");
  return list.length ? list[list.length - 1] : null;
}

// Hàm xử lý dùng cả Mouse và Touch
function getPoint(e) {
  return e.touches?.length ? e.touches[0] : e;
}

// Hàm xử lý khi nhấn
function handleMouseDown(e) {
  const card = getTopCard(); // Lấy thẻ trên cùng
  if (!card) {
    return;
  }

  isDragging = true; // Đang "kéo"
  currentCard = card; // Lưu lại card hiện tại đang xử lý

  const p = getPoint(e);
  startX = p.clientX; // Lưu lại bị trí X lúc bắt đầu
  lastX = p.clientX; // Vị trí X mới nhất

  currentCard.style.transition = "none";

  if (e.cancelable) {
    e.preventDefault();
  }
}

// Hàm xử lý khi di chuyển
function handleMouseMove(e) {
  if (!isDragging || !currentCard) {
    return;
  }

  const p = getPoint(e);
  lastX = p.clientX; // Cập nhật vị trí mới nhất

  const distanceX = lastX - startX; // Quãng đường di chuyển
  const rot = distanceX * 0.15; // Xoay nhẹ trong quãng đường kéo

  currentCard.style.transform = `translate(${distanceX}px) rotate(${rot}deg)`;

  if (distanceX >= 0) {
    currentCard.style.border = `5px solid #50A14F`;
    btnRegularLike.style.display = "none";
    btnSolidLike.style.display = "inline-block";
    btnSolidLike.style.transform = `scale(1.4)`;
    btnRegularDislike.style.display = "inline-block";
    btnSolidDislike.style.display = "none";
  } else if (distanceX <= 0) {
    currentCard.style.border = `5px solid red`;
    btnRegularDislike.style.display = "none";
    btnSolidDislike.style.display = "inline-block";
    btnSolidDislike.style.transform = `scale(1.4)`;
    btnSolidLike.style.display = "none";
    btnRegularLike.style.display = "inline-block";
  } else {
    currentCard.style.border = "none";
  }

  if (e.cancelable) {
    e.preventDefault();
  }
}

// Hàm xử lý khi nhả
function handleMouseUp(e) {
  if (!currentCard) {
    isDragging = false;
    return;
  }

  currentCard.style.transition = `transform .35s ease`;
  currentCard.style.border = "none";
  btnRegularLike.style.display = "inline-block";
  btnSolidLike.style.display = "none";
  btnRegularDislike.style.display = "inline-block";
  btnSolidDislike.style.display = "none";

  // Quãng đường = Vị trí hiên tại - vị trí ban đầu
  const distanceX = lastX - startX;

  // Lấy chiều rộng của card
  const cardWidth = currentCard.offsetWidth;

  // Nếu quãng đường kéo lớn hơn 1/2 chiều rộng, thì ra ngoài
  if (distanceX >= cardWidth / 2) {
    swipeCard(currentCard, "right");
  } else if (distanceX <= -cardWidth / 2) {
    swipeCard(currentCard, "left");
  } else {
    // Trả về vị trí ban đầu
    currentCard.style.transform = `translate(0) rotate(0)`;
  }

  isDragging = false;
}

// Hàm xử lý trượt
function swipeCard(card, direction) {
  if (!card) {
    return;
  }

  card.style.transition = `transform .4s ease, opacity .4s ease`;

  if (direction === "right") {
    // Kéo sang phải
    card.style.transform = `translate(${FLY_X}px, ${FLY_Y}px) rotate(50deg)`;
  } else if (direction === "left") {
    // Kéo sang trái
    card.style.transform = `translate(${-FLY_X}px, ${FLY_Y}px) rotate(-50deg)`;
  }

  // Hiệu ứng mờ dần khi bay
  card.style.opacity = "0";

  // Khi animation kết thúc  xóa card khỏi DOM
  setTimeout(() => {
    card.remove();
    currentCard = null; // Reset lại bến card hiện tại
  }, 400);
}

// Gọi sự kiện cho mouse
stackCards.addEventListener("mousedown", handleMouseDown);
document.addEventListener("mousemove", handleMouseMove);
document.addEventListener("mouseup", handleMouseUp);

// Gán sự kiện cho touch
stackCards.addEventListener("touchstart", handleMouseDown);
document.addEventListener("touchmove", handleMouseMove);
document.addEventListener("touchend", handleMouseUp);

// Gán sự kiện cho nút btn
btnRegularDislike.addEventListener("click", () => {
  const card = getTopCard();
  if (card) {
    swipeCard(card, "left");
  }
});

btnRegularLike.addEventListener("click", () => {
  const card = getTopCard();
  if (card) {
    swipeCard(card, "right");
  }
});
