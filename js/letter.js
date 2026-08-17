const modalBackdrop = document.getElementById("modalBackdrop");
const closeBtn = document.getElementById("closeModalBtn");
const openLetter = document.getElementById("openLetter");
const readBtn = document.getElementById("readBtn");
const letterText = document.getElementById("letterText");

// ✅ ข้อความจดหมาย
const MESSAGE = `
Hbd14น่าาาาหมุหมิงงงอ้วนคนนเก่งของหมุไรซ์ขอออให้หมุหมิงงมีความสุขมากมากเลยน่ะอ้วนนน ิ ิ ิ
หมุหมิงงงเกิดดดเล้ววน่าาคนเก่งงของเค้าาาา ิ  ิิขอให้หมุหมิงงสุขภาพแข็งแรงรงไม่เจบป่วยทามงานที่โรงเรียนเล้วม่ายเหนื่อยมีความสุขนายทุกๆวานนนเปนหมุร่าเริงงของเค้าเลยยน่าาาาอ้วนนน หมุไรซ์รักกกกกหมุหมิงมากมากกกเลยยน่าาาา ิ ิ ิ ิ ิ
`;

// 🔓 เปิด modal
function openModal(){
  letterText.textContent = MESSAGE.trim();
  modalBackdrop.style.display = "flex";
}

// ❌ ปิด modal
function closeModal(){
  modalBackdrop.style.display = "none";
}

// ===== EVENTS =====
if(openLetter){
  openLetter.addEventListener("click", openModal);
}

if(readBtn){
  readBtn.addEventListener("click", openModal);
}

if(closeBtn){
  closeBtn.addEventListener("click", closeModal);
}

// กดพื้นหลังเพื่อปิด
modalBackdrop.addEventListener("click", (e)=>{
  if(e.target === modalBackdrop){
    closeModal();
  }
});
