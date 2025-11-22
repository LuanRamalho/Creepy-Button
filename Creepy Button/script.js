const button = document.querySelector(".creepy-btn");
const eyesRef = button.querySelector(".creepy-btn__eyes");
const pupils = button.querySelectorAll(".creepy-btn__pupil");
function updateEyes(e) {
const event = e.touches ? e.touches[0] : e;
const eyesRect = eyesRef.getBoundingClientRect();
const eyesCenter = {
x: eyesRect.left + eyesRect.width / 2,
y: eyesRect.top + eyesRect.height / 2
};
const dx = event.clientX - eyesCenter.x;
const dy = event.clientY - eyesCenter.y;
const angle = Math.atan2(-dy, dx) + Math.PI / 2;
const visionRangeX = 180;
const visionRangeY = 75;
const distance = Math.hypot(dx, dy);
const x = Math.sin(angle) * distance / visionRangeX;
const y = Math.cos(angle) * distance / visionRangeY;
pupils.forEach(pupil => {
pupil.style.transform = `translate(${(-50 + x*50)}%, ${(-50 + y*50)}%)`;
});
}
button.addEventListener("mousemove", updateEyes);
button.addEventListener("touchmove", updateEyes);