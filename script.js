const yearNode = document.getElementById("year");
const toast = document.getElementById("toast");
const placeholderButtons = document.querySelectorAll(".placeholder-btn");

let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");

  if (toastTimer) {
    window.clearTimeout(toastTimer);
  }

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 2200);
}

yearNode.textContent = new Date().getFullYear();

placeholderButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const label = button.dataset.label || "这个位置";
    showToast(`${label} 还没填。后面换成你的真实链接或联系方式就可以上线。`);
  });
});
