//Dark Mode
const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  // ganti tombol jadi light mode
  if (document.body.classList.contains("dark")) {
    toggle.textContent = "☀️";
  } else {
    toggle.textContent = "🌙";
  }
});

// scroll reveal
const items = document.querySelectorAll(".timeline-item");

function revealTimelineItems() {
  items.forEach(item => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      item.classList.add("show");
    }
  });
}

// jalan saat scroll
window.addEventListener("scroll", revealTimelineItems);

// jalan saat load untuk item yang sudah terlihat
window.addEventListener("load", revealTimelineItems);
