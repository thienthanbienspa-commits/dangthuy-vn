// dangthuy.vn — Interactive JS (zero dependencies)
// Cấu hình Webhook Google Apps Script (khi triển khai thật, dán URL Web App vào đây)
window.DANGTHUY_CONFIG = {
  leadWebhookUrl: "" // Ví dụ: "https://script.google.com/macros/s/XXXX/exec"
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation toggle
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false");
    });
  }

  // 2. Blog index filtering & search
  const grid = document.getElementById("blogGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("blogSearch");
  const showAllToggle = document.getElementById("toggleUpcoming");

  if (grid && Array.isArray(window.DANGTHUY_POSTS)) {
    let activeCategory = "all";
    let searchTerm = "";
    let includeUpcoming = true;

    const renderPosts = () => {
      const filtered = window.DANGTHUY_POSTS.filter((p) => {
        const matchCat = activeCategory === "all" || p.category === activeCategory;
        const matchPub = includeUpcoming || p.published;
        const q = searchTerm.trim().toLowerCase();
        const matchQ =
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.keyword.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q);
        return matchCat && matchPub && matchQ;
      });

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="card" style="grid-column: 1 / -1; text-align:center;">
          <h3>Chưa tìm thấy bài viết phù hợp</h3>
          <p>Chị thử đổi từ khóa khác hoặc chọn "Tất cả" để xem trọn bộ 30 chủ đề tháng 1/2027 nhé.</p>
        </div>`;
        return;
      }

      grid.innerHTML = filtered
        .map((p) => {
          const pillClass = `pill-${p.category}`;
          const badgeHtml = p.published
            ? `<span class="pill ${pillClass}">${p.categoryLabel} · Đã đăng</span>`
            : `<span class="pill pill-soon">${p.categoryLabel} · Lịch ${p.date}</span>`;
          const titleHtml = p.published
            ? `<a href="${p.url}">${p.title}</a>`
            : `${p.title}`;
          const footerHtml = p.published
            ? `<span>${p.date} · ${p.readTime}</span><a href="${p.url}">Đọc bài →</a>`
            : `<span>Từ khóa: ${p.keyword}</span><span>Sắp đăng</span>`;
          const thumbHtml = p.image
            ? `<a href="${p.url}" style="display:block; margin:-1.6rem -1.6rem 1rem -1.6rem; overflow:hidden; border-radius:16px 16px 0 0;"><img src="${p.image}" alt="${p.title}" width="1200" height="630" loading="lazy" style="width:100%; aspect-ratio:1200/630; object-fit:cover; display:block;" /></a>`
            : "";
          return `
            <article class="card post-card">
              ${thumbHtml}
              <div>${badgeHtml}</div>
              <h3>${titleHtml}</h3>
              <p class="excerpt">${p.excerpt}</p>
              <div class="post-meta">${footerHtml}</div>
            </article>
          `;
        })
        .join("");
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.category || "all";
        renderPosts();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchTerm = e.target.value;
        renderPosts();
      });
    }

    if (showAllToggle) {
      showAllToggle.addEventListener("change", (e) => {
        includeUpcoming = e.target.checked;
        renderPosts();
      });
    }

    renderPosts();
  }

  // 3. Lead capture form (Opt-in Cẩm Nang 7 Ngày)
  document.querySelectorAll(".js-lead-form").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const statusEl = form.querySelector(".form-status");
      const name = (form.querySelector('[name="name"]')?.value || "").trim();
      const email = (form.querySelector('[name="email"]')?.value || "").trim();
      const phone = (form.querySelector('[name="phone"]')?.value || "").trim();
      const redirectUrl = form.dataset.redirect || "cam-on.html";

      if (!name || !email || !phone) {
        if (statusEl) statusEl.textContent = "Chị vui lòng điền đủ Họ tên, Email và Số Zalo để nhận tài liệu nhé.";
        return;
      }

      if (statusEl) statusEl.textContent = "Đang gửi Cẩm Nang 7 Ngày cho chị...";

      try {
        localStorage.setItem("dangthuy_lead_name", name);
        if (window.DANGTHUY_CONFIG.leadWebhookUrl) {
          await fetch(window.DANGTHUY_CONFIG.leadWebhookUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name,
              email,
              phone,
              source: window.location.pathname,
              timestamp: new Date().toISOString()
            })
          });
        }
      } catch (err) {
        console.warn("Lead webhook fallback:", err);
      }

      window.location.href = redirectUrl;
    });
  });

  // 4. Personalize Thank You Page greeting
  const greetNameEl = document.getElementById("thankYouName");
  if (greetNameEl) {
    const saved = localStorage.getItem("dangthuy_lead_name");
    if (saved) greetNameEl.textContent = saved;
  }

  // 5. Contact form handler
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = contactForm.querySelector(".form-status");
      if (status) {
        status.textContent = "Cảm ơn chị đã gửi câu hỏi! Đội ngũ cô Đặng Thủy sẽ phản hồi qua Zalo hoặc Email trong thời gian sớm nhất.";
      }
      contactForm.reset();
    });
  }
});
