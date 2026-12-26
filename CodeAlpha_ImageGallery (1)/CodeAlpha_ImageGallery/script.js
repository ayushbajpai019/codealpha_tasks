const photos = [
  { title: "Above the Clouds", category: "nature", label: "Nature", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85", alt: "Snow-covered mountain peaks above the clouds" },
  { title: "Quiet Geometry", category: "architecture", label: "Architecture", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1000&q=85", alt: "Minimal white modern architecture" },
  { title: "The Open Road", category: "travel", label: "Travel", image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1000&q=85", alt: "Scenic road through a landscape" },
  { title: "Golden Hour", category: "nature", label: "Nature", image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85", alt: "Golden sunlight over a misty field" },
  { title: "Lines & Light", category: "architecture", label: "Architecture", image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85", alt: "Architectural lines and modern building" },
  { title: "Somewhere Blue", category: "travel", label: "Travel", image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=85", alt: "Blue ocean waves meeting the shore" },
  { title: "Small Wonders", category: "details", label: "Details", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85", alt: "Soft flowers in a garden" },
  { title: "Into the Green", category: "nature", label: "Nature", image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85", alt: "Sunlight filtering through a green forest" },
  { title: "City Rhythm", category: "architecture", label: "Architecture", image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85", alt: "City skyline at dusk" },
  { title: "A Slow Morning", category: "details", label: "Details", image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=85", alt: "Coffee on a cafe table" },
  { title: "Desert Silence", category: "travel", label: "Travel", image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1000&q=85", alt: "Warm desert dunes" },
  { title: "The Little Things", category: "details", label: "Details", image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=85", alt: "Carefully arranged objects in a warm interior" }
];

const grid = document.getElementById("galleryGrid");
const count = document.getElementById("photoCount");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxIndex = document.getElementById("lightboxIndex");
let activeFilter = "all";
let visiblePhotos = [...photos];
let currentIndex = 0;
let lastFocusedElement = null;

function getVisiblePhotos() {
  const query = searchInput.value.trim().toLowerCase();
  return photos.filter(photo => {
    const matchesCategory = activeFilter === "all" || photo.category === activeFilter;
    const matchesSearch = `${photo.title} ${photo.label} ${photo.alt}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

function renderGallery() {
  visiblePhotos = getVisiblePhotos();
  grid.innerHTML = "";
  count.textContent = `${visiblePhotos.length} photograph${visiblePhotos.length === 1 ? "" : "s"}`;
  emptyState.hidden = visiblePhotos.length !== 0;

  visiblePhotos.forEach((photo, index) => {
    const card = document.createElement("article");
    card.className = "gallery-card";
    card.innerHTML = `
      <div class="card-image-wrap">
        <img class="card-image" src="${photo.image}" alt="${photo.alt}" loading="lazy">
        <button class="card-open" type="button" aria-label="Open ${photo.title}">↗</button>
      </div>
      <div class="card-meta">
        <div><h3 class="card-title">${photo.title}</h3><div class="card-category">${photo.label}</div></div>
        <span class="card-number">${String(index + 1).padStart(2, "0")}</span>
      </div>`;
    card.querySelector(".card-image-wrap").addEventListener("click", () => openLightbox(index));
    card.querySelector(".card-open").addEventListener("click", event => {
      event.stopPropagation();
      openLightbox(index);
    });
    grid.appendChild(card);
  });
}

function openLightbox(index) {
  currentIndex = index;
  lastFocusedElement = document.activeElement;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("closeLightbox").focus();
}

function updateLightbox() {
  const photo = visiblePhotos[currentIndex];
  if (!photo) return;
  lightboxImage.src = photo.image.replace("w=1000", "w=1800");
  lightboxImage.alt = photo.alt;
  lightboxTitle.textContent = photo.title;
  lightboxCategory.textContent = photo.label;
  lightboxIndex.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(visiblePhotos.length).padStart(2, "0")}`;
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocusedElement) lastFocusedElement.focus();
}

function showNext(direction) {
  if (!visiblePhotos.length) return;
  currentIndex = (currentIndex + direction + visiblePhotos.length) % visiblePhotos.length;
  updateLightbox();
}

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    const previousActive = document.querySelector(".filter-btn.active");
    if (previousActive) {
      previousActive.classList.remove("active");
      previousActive.setAttribute("aria-pressed", "false");
    }
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    activeFilter = button.dataset.filter;
    renderGallery();
  });
});

searchInput.addEventListener("input", renderGallery);
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
document.getElementById("prevImage").addEventListener("click", () => showNext(-1));
document.getElementById("nextImage").addEventListener("click", () => showNext(1));

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") showNext(1);
  if (event.key === "ArrowLeft") showNext(-1);
});

renderGallery();
