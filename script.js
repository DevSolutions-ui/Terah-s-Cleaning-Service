// Terah's Cleaning Service — Interactive Standalone Script

document.addEventListener("DOMContentLoaded", () => {
  // Set current copyright year
  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileNav = document.getElementById("mobileNav");
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener("click", () => {
      mobileNav.classList.toggle("open");
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileNav.classList.remove("open"));
    });
  }

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Service "Request Free Estimate" buttons scroll & pre-check checkbox
  document.querySelectorAll(".link-estimate").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetService = btn.getAttribute("data-service");
      if (targetService) {
        const box = document.querySelector(`input[name="service"][value="${targetService}"]`);
        if (box) box.checked = true;
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => document.getElementById("nameInput")?.focus(), 420);
    });
  });

  // Contact Quote Form Validation & Direct WhatsApp Submission
  const quoteForm = document.getElementById("quoteForm");
  const formFeedback = document.getElementById("formFeedback");
  if (quoteForm && formFeedback) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(quoteForm);
      const name = String(formData.get("name") || "").trim();
      const business = String(formData.get("business") || "").trim();
      const phone = String(formData.get("phone") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const address = String(formData.get("address") || "").trim();
      const serviceDate = String(formData.get("serviceDate") || "").trim();
      const serviceTime = String(formData.get("serviceTime") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const services = Array.from(
        quoteForm.querySelectorAll('input[name="service"]:checked')
      ).map((el) => el.value);

      if (name.length < 2) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Please enter your name.";
        return;
      }
      if (phone.replace(/\D/g, "").length < 7) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Please enter a valid phone number.";
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent = "Please enter a valid email address.";
        return;
      }

      const lines = [
        "Hello Terah’s Cleaning Service! I would like to request a free estimate.",
        "",
        `Name: ${name}`,
        business ? `Home / Business: ${business}` : null,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        address ? `Address: ${address}` : null,
        serviceDate ? `Preferred Date: ${serviceDate}` : null,
        serviceDate || serviceTime ? `Preferred Time: ${serviceTime}` : null,
        `Service Needed: ${services.length ? services.join(", ") : "House Cleaning"}`,
        message ? `Details: ${message}` : null,
      ].filter(Boolean);

      const waUrl = `https://wa.me/19792778256?text=${encodeURIComponent(lines.join("\n"))}`;

      formFeedback.className = "form-feedback success";
      formFeedback.innerHTML = "";
      const textNode = document.createTextNode(
        "Ready to send! Opening WhatsApp chat with Terah’s Cleaning Service (+1 979-277-8256). "
      );
      const waLink = document.createElement("a");
      waLink.href = waUrl;
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.textContent = "Open WhatsApp Chat";
      formFeedback.appendChild(textNode);
      formFeedback.appendChild(waLink);

      const trigger = document.createElement("a");
      trigger.href = waUrl;
      trigger.target = "_blank";
      trigger.rel = "noopener noreferrer";
      document.body.appendChild(trigger);
      trigger.click();
      trigger.remove();
    });
  }

  // Testimonials Carousel (Authentic Google Reviews)
  const testimonials = [
    {
      quote:
        "Best of the best! I also feel a wave of calm when she leaves our home and studio! Every corner feels refreshed, spotless, and ready for the week.",
      author: "xBrenham Board & Brush",
      source: "Google Review · Brenham, TX",
      image: "assets/images/client-living-room.png",
      caption: "Freshly cleaned Brenham home living room photo shared by client",
    },
    {
      quote:
        "I’ve been using Terah for a few months now and am very pleased. She’s very attentive to detail and is very thorough! Highly recommended.",
      author: "Shari Tackert",
      source: "Google Review · Repeat Client",
      image: "assets/images/service-residential.jpg",
      caption: "Ongoing recurring residential home care in Washington County",
    },
    {
      quote:
        "Clear arrival times, thoughtful checklists, and calm workspaces every single visit — from cozy homes to creative Brenham studios.",
      author: "Local Studio & Office Care",
      source: "Brenham Commercial Spaces",
      image: "assets/images/service-commercial.jpg",
      caption: "Detailed studio and office floor cleaning across Brenham, TX",
    },
  ];

  let activeIndex = 0;
  const quoteEl = document.getElementById("testimonialQuote");
  const authorEl = document.getElementById("testimonialAuthor");
  const sourceEl = document.getElementById("testimonialSource");
  const imgEl = document.getElementById("testimonialImage");
  const captionEl = document.getElementById("testimonialCaption");
  const dotsWrap = document.getElementById("carouselDots");

  function renderTestimonial() {
    const item = testimonials[activeIndex];
    if (quoteEl) quoteEl.textContent = `“${item.quote}”`;
    if (authorEl) authorEl.textContent = item.author;
    if (sourceEl) sourceEl.textContent = item.source;
    if (imgEl) imgEl.src = item.image;
    if (captionEl) captionEl.textContent = item.caption;
    if (dotsWrap) {
      dotsWrap.innerHTML = "";
      testimonials.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", `Show review ${idx + 1}`);
        if (idx === activeIndex) dot.classList.add("active");
        dot.addEventListener("click", () => {
          activeIndex = idx;
          renderTestimonial();
        });
        dotsWrap.appendChild(dot);
      });
    }
  }

  document.getElementById("prevTestimonial")?.addEventListener("click", () => {
    activeIndex = (activeIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonial();
  });
  document.getElementById("nextTestimonial")?.addEventListener("click", () => {
    activeIndex = (activeIndex + 1) % testimonials.length;
    renderTestimonial();
  });
  renderTestimonial();

  // Interactive Booking Assistant Widget
  const chatPanel = document.getElementById("chatPanel");
  const chatBubble = document.getElementById("chatBubble");
  const chatLauncher = document.getElementById("chatLauncher");
  const chatCloseBtn = document.getElementById("chatCloseBtn");
  const dismissBubble = document.getElementById("dismissBubble");
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatQuoteLink = document.getElementById("chatQuoteLink");

  function appendMsg(role, text) {
    if (!chatMessages) return;
    const div = document.createElement("div");
    div.className = `msg ${role}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  appendMsg(
    "bot",
    "Hi there! I’m Tara with Terah’s Cleaning Service in Brenham. Looking to refresh your home, carpet, or studio? Ask me about rates, services, or scheduling!"
  );

  function toggleChat(forceOpen) {
    if (!chatPanel) return;
    const open = typeof forceOpen === "boolean" ? forceOpen : !chatPanel.classList.contains("open");
    chatPanel.classList.toggle("open", open);
    if (open && chatBubble) chatBubble.style.display = "none";
    if (open) setTimeout(() => chatInput?.focus(), 120);
  }

  chatLauncher?.addEventListener("click", () => toggleChat());
  chatBubble?.addEventListener("click", () => toggleChat(true));
  chatCloseBtn?.addEventListener("click", () => toggleChat(false));
  chatQuoteLink?.addEventListener("click", () => toggleChat(false));
  dismissBubble?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (chatBubble) chatBubble.style.display = "none";
  });

  function replyToVisitor(text) {
    const q = text.toLowerCase();
    if (q.includes("price") || q.includes("cost") || q.includes("rate") || q.includes("estimate") || q.includes("quote")) {
      return "Standard home cleanings typically start around $120–$180 depending on bedrooms and baths, and first-time deep cleans start near $220+. Every estimate is free with zero surprise fees — fill out the Contact Us card or call +1 979-277-8256!";
    }
    if (q.includes("service") || q.includes("offer") || q.includes("carpet") || q.includes("office") || q.includes("studio")) {
      return "We offer House Cleaning (weekly, bi-weekly, or one-time), Carpet & Deep Cleaning, and Studio / Office / Post-Construction Cleaning across Brenham, TX. Which space are you looking to schedule?";
    }
    if (q.includes("hour") || q.includes("open") || q.includes("time") || q.includes("available") || q.includes("book")) {
      return "We’re available Monday through Saturday from 8:00 AM to 6:00 PM with flexible arrival windows. Submit your preferred day in the Contact Us form or call +1 979-277-8256 to lock in your spot!";
    }
    if (q.includes("phone") || q.includes("call") || q.includes("number") || q.includes("contact")) {
      return "You can reach Terah directly by phone or text at +1 979-277-8256, or email hello@terahscleaning.com. We’d love to help!";
    }
    return "Thanks for reaching out! Terah’s Cleaning Service handles homes, carpets, and commercial studios across Brenham, TX. Share your preferred service or call +1 979-277-8256 for a fast free estimate!";
  }

  chatForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = (chatInput?.value || "").trim();
    if (!text) return;
    appendMsg("user", text);
    chatInput.value = "";
    setTimeout(() => appendMsg("bot", replyToVisitor(text)), 420);
  });
});
