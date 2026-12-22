const artworks = [
  {
    id: 1,
    title: "Sessiz Yörünge",
    category: "fineline",
    categoryLabel: "Fine Line",
    placement: "Sol Ön Kol",
    desc: "İnce tek çizgi geçişleri ve hafif noktalama gölgelendirmeyle hazırlanmış minimalist yörünge çalışması.",
    img: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=800&q=80",
    svg: `<svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="46" stroke-width="1.3"/><ellipse cx="80" cy="80" rx="62" ry="22" transform="rotate(-24 80 80)" stroke-width="1.2"/><circle cx="80" cy="80" r="7" stroke-width="1.4"/></svg>`
  },
  {
    id: 2,
    title: "Boşlukta Kök",
    category: "blackwork",
    categoryLabel: "Blackwork",
    placement: "Sağ Kol Üstü",
    desc: "Yoğun siyah kontrast ve negatif alan dengesiyle kurgulanan organik blackwork çalışması.",
    img: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=800&q=80",
    svg: `<svg viewBox="0 0 160 160"><path d="M80 20 L124 80 L80 140 L36 80 Z" stroke-width="1.5"/><path d="M80 38 L80 122 M56 80 L104 80" stroke-width="1.3"/><circle cx="80" cy="80" r="16" stroke-width="1.4"/></svg>`
  },
  {
    id: 3,
    title: "Altın Eksen",
    category: "geometric",
    categoryLabel: "Geometrik",
    placement: "Baldır / Bilek Üstü",
    desc: "Keskin açı ve simetri prensipleriyle oluşturulan geometrik form etüdü.",
    img: "https://images.unsplash.com/photo-1590246814883-57c511e76917?auto=format&fit=crop&w=800&q=80",
    svg: `<svg viewBox="0 0 160 160"><polygon points="80,22 132,118 28,118" stroke-width="1.4"/><polygon points="80,138 132,42 28,42" stroke-width="1.2"/><circle cx="80" cy="80" r="34" stroke-width="1.2"/></svg>`
  },
  {
    id: 4,
    title: "Gece Dalı",
    category: "fineline",
    categoryLabel: "Fine Line",
    placement: "Köprücük Kemiği",
    desc: "Hafif çizgi ağırlığıyla cildin doğal kıvrımını takip eden botanik fine line çizim.",
    img: "https://images.unsplash.com/photo-1562962245-1eb8f6b5b67e?auto=format&fit=crop&w=800&q=80",
    svg: `<svg viewBox="0 0 160 160"><path d="M35 125 C65 95, 90 60, 125 32" stroke-width="1.4"/><path d="M68 92 C55 78, 52 62, 62 50 C74 60, 76 76, 68 92 Z" stroke-width="1.2"/></svg>`
  },
  {
    id: 5,
    title: "Karanlık Tutulma",
    category: "blackwork",
    categoryLabel: "Blackwork",
    placement: "Omuz Arkası",
    desc: "Derin siyah tonlar ve ince ışın hatlarıyla öne çıkan tutulma kompozisyonu.",
    img: "https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&w=800&q=80",
    svg: `<svg viewBox="0 0 160 160"><circle cx="80" cy="80" r="32" stroke-width="2"/><path d="M80 18 V34 M80 126 V142 M18 80 H34 M126 80 H142" stroke-width="1.4"/></svg>`
  },
  {
    id: 6,
    title: "Kesişen Denge",
    category: "geometric",
    categoryLabel: "Geometrik",
    placement: "Ön Kol İç Kısmı",
    desc: "Kare ve daire oranlarının iç içe geçtiği dengeli geometrik tasarım.",
    img: "https://images.unsplash.com/photo-1542727365-19732a80dcfd?auto=format&fit=crop&w=800&q=80",
    svg: `<svg viewBox="0 0 160 160"><rect x="42" y="42" width="76" height="76" stroke-width="1.4"/><rect x="56" y="56" width="48" height="48" transform="rotate(45 80 80)" stroke-width="1.2"/><circle cx="80" cy="80" r="22" stroke-width="1.3"/></svg>`
  }
];

function initNavbar() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

function renderArtworkMedia(item) {
  return `<img src="${item.img}" alt="${item.title} - ${item.categoryLabel} dövme referans fotoğrafı" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" /><div style="display:none; width:100%; height:100%; padding:1.5rem; align-items:center; justify-content:center;">${item.svg}</div>`;
}

function initGallery(limit = null) {
  const galleryGrid = document.getElementById("galleryGrid");
  if (!galleryGrid) return;

  const filterButtons = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("artModal");
  const modalClose = document.getElementById("modalClose");
  const modalArt = document.getElementById("modalArt");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");

  function renderGallery(filter = "all") {
    let items = filter === "all"
      ? artworks
      : artworks.filter(item => item.category === filter);

    if (limit) {
      items = items.slice(0, limit);
    }

    galleryGrid.innerHTML = items.map(item => `
      <article class="tattoo-card" data-id="${item.id}" tabindex="0" role="button" aria-label="${item.title} detayını aç">
        <div class="artwork">${renderArtworkMedia(item)}</div>
        <div class="tattoo-meta">
          <div class="tattoo-top">
            <span>${item.categoryLabel}</span>
            <span>${item.placement}</span>
          </div>
          <h3 class="tattoo-title">${item.title}</h3>
          <p class="tattoo-sub">${item.desc}</p>
        </div>
      </article>
    `).join("");

    document.querySelectorAll(".tattoo-card").forEach(card => {
      const openItem = () => {
        const item = artworks.find(a => a.id === Number(card.dataset.id));
        if (!item || !modal) return;
        modalArt.innerHTML = renderArtworkMedia(item);
        modalCategory.textContent = `${item.categoryLabel} • ${item.placement}`;
        modalTitle.textContent = item.title;
        modalDesc.textContent = item.desc;
        modal.classList.add("open");
      };
      card.addEventListener("click", openItem);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openItem();
        }
      });
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.filter);
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", e => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  renderGallery("all");
}

function initFaq() {
  document.querySelectorAll(".faq-q").forEach(q => {
    q.addEventListener("click", () => {
      q.parentElement.classList.toggle("open");
    });
  });
}

const NOTIFY_EMAIL = "dalilhan5234@gmail.com";

function initContactForm() {
  const bookingForm = document.getElementById("bookingForm");
  const formMsg = document.getElementById("formMsg");
  const artistSelect = document.getElementById("artist");
  if (!bookingForm || !formMsg) return;

  const params = new URLSearchParams(window.location.search);
  const preselectedArtist = params.get("sanatci");
  if (preselectedArtist && artistSelect) {
    const exists = Array.from(artistSelect.options).some(opt => opt.value === preselectedArtist);
    if (exists) artistSelect.value = preselectedArtist;
  }

  bookingForm.addEventListener("submit", e => {
    const name = document.getElementById("name").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const placementEl = document.getElementById("placement");
    const placement = placementEl ? placementEl.value.trim() : "";
    const idea = document.getElementById("idea").value.trim();
    const artist = artistSelect ? artistSelect.value : "VOID Stüdyo";

    if (!name || !contact || !idea) {
      e.preventDefault();
      formMsg.style.display = "block";
      formMsg.style.background = "rgba(224, 108, 117, 0.12)";
      formMsg.style.borderColor = "rgba(224, 108, 117, 0.4)";
      formMsg.style.color = "var(--danger)";
      formMsg.textContent = "Lütfen ad soyad, iletişim bilgisi ve tasarım fikri alanlarını doldur.";
      return;
    }

    const subjectInput = bookingForm.querySelector('input[name="_subject"]');
    if (subjectInput) {
      subjectInput.value = `𖣂 VOID Tattoo Studio Yeni Randevu: ${name} (${artist})`;
    }

    const isLocalFile = window.location.protocol === "file:";
    if (isLocalFile) {
      e.preventDefault();
      const subject = encodeURIComponent(`𖣂 VOID Tattoo Studio Randevu: ${name} (${artist})`);
      const bodyLines = [
        `Ad Soyad: ${name}`,
        `İletişim: ${contact}`,
        `Tercih Edilen Sanatçı: ${artist}`,
        `Bölge & Boyut: ${placement || "Belirtilmedi"}`,
        `Tasarım Fikri: ${idea}`
      ];
      const mailtoUrl = `mailto:${NOTIFY_EMAIL}?subject=${subject}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      formMsg.style.display = "block";
      formMsg.style.background = "rgba(212, 180, 131, 0.14)";
      formMsg.style.borderColor = "rgba(212, 180, 131, 0.45)";
      formMsg.style.color = "#f3f1ed";
      formMsg.innerHTML = `Sayfa doğrudan dosya (<code>file://</code>) olarak açıldığı için FormSubmit engellenebilir. <a href="${mailtoUrl}" style="color:var(--accent);text-decoration:underline;">E-posta ile göndermek için tıkla</a> veya sayfayı bir sunucu/hosting üzerinden aç.`;
      window.location.href = mailtoUrl;
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initGallery(window.GALLERY_LIMIT || null);
  initFaq();
  initContactForm();
});
