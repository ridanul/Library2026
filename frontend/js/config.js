window.LIB_CONFIG = {
  API_BASE: window.location.protocol === "file:" ? "http://localhost:8000/api" : "https://library.ridanul.tech/api",
  DEMO_MODE_FALLBACK: false,
  ENDPOINTS: {
    register: "/auth/register",
    login: "/auth/login",
    me: "/auth/me",
    books: "/books",
    book: (id) => `/books/${id}`,
    borrow: (id) => `/books/${id}/borrow`,
    returnBook: (id) => `/books/${id}/return`,
    recommendations: "/recommendations",
    interests: "/users/interests",
    notifications: "/notifications",
    notificationRead: (id) => `/notifications/${id}/read`,
    verifyEmail: "/auth/verify",
    resendVerification: "/auth/resend-verification",
    profile: "/users/me",
    uploadCover: "/uploads/cover",
    bookReviews: (id) => `/books/${id}/reviews`,
  },
};
(function highlightActiveNav() {
  const applyActive = () => {
    const rawPage = window.location.pathname.split("/").pop() || "index.html";
    const currentPage = rawPage.endsWith(".html") ? rawPage : `${rawPage}.html`;

    document.querySelectorAll("header a, nav a").forEach((link) => {
      const href = (link.getAttribute("href") || "").split("#")[0].split("?")[0];
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      let targetPage = href === "./" || href === "/" ? "index.html" : href.split("/").pop();
      if (!targetPage.endsWith(".html")) targetPage = `${targetPage}.html`;

      // Skip logo and Dashboard CTA button
      if (link.querySelector("img") || targetPage === "dashboard.html") return;

      if (targetPage === currentPage) {
        link.classList.add("nav-active");
        link.style.backgroundColor = "#D97706";
        link.style.color = "#FFFFFF";
        link.style.padding = "6px 14px";
        link.style.borderRadius = "6px";
        link.style.fontWeight = "600";
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("nav-active", "active");
        link.style.backgroundColor = "";
        link.style.color = "";
        link.removeAttribute("aria-current");
      }
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyActive);
  } else {
    applyActive();
  }
})();