// Event Registration System with GSAP Animations
document.addEventListener("DOMContentLoaded", function () {
  // ===================================
  // GSAP ANIMATIONS INITIALIZATION
  // ===================================

  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  // Configure GSAP for optimal performance
  gsap.config({
    nullTargetWarn: false,
    force3D: true,
  });

  // Configure ScrollTrigger for ultra-smooth scrolling
  ScrollTrigger.config({
    limitCallbacks: true,
    syncInterval: 50,
  });

  // Enable smooth scrolling normalization
  ScrollTrigger.normalizeScroll({
    allowNestedScroll: true,
    lockAxis: false,
    momentum: (self) => Math.min(3, self.velocityY / 1000),
  });

  // ===================================
  // HERO SECTION ANIMATIONS
  // ===================================

  // Animate hero left section
  gsap.from(".hero-left", {
    duration: 1.2,
    x: -100,
    opacity: 0,
    ease: "power3.out",
  });

  // Animate hero logo with scale and rotation
  gsap.from(".hero-l-image img", {
    duration: 1.5,
    scale: 0.8,
    rotation: -15,
    opacity: 0,
    ease: "elastic.out(1, 0.5)",
    delay: 0.3,
  });

  // Animate hero text
  gsap.from(".hero-l-txt h2", {
    duration: 1,
    y: 50,
    opacity: 0,
    stagger: 0.2,
    ease: "back.out(1.7)",
    delay: 0.5,
  });

  // Hero right section - no entrance animations, static display

  // ===================================
  // MARQUEE SECTION ANIMATIONS
  // ===================================

  gsap.from(".marquee-one", {
    scrollTrigger: {
      trigger: ".marquee-section",
      start: "top 80%",
      toggleActions: "play none none none",
    },
    duration: 1,
    x: -100,
    opacity: 0,
    ease: "power2.out",
  });

  gsap.from(".marquee-two", {
    scrollTrigger: {
      trigger: ".marquee-section",
      start: "top 80%",
      toggleActions: "play none none none",
    },
    duration: 1,
    x: 100,
    opacity: 0,
    ease: "power2.out",
    delay: 0.2,
  });

  // ===================================
  // REGISTRATION HEADING ANIMATION
  // ===================================

  gsap.from(".registration-heading", {
    scrollTrigger: {
      trigger: ".registration-heading",
      start: "top 85%",
      toggleActions: "play none none none",
    },
    duration: 1.2,
    scale: 0.5,
    opacity: 0,
    rotation: -10,
    ease: "back.out(2)",
  });

  // Split text animation for heading
  const heading = document.querySelector(".registration-heading");
  if (heading) {
    const text = heading.textContent;
    heading.innerHTML = text
      .split("")
      .map((char) =>
        char === "\n"
          ? "<br>"
          : `<span class="char">${char === " " ? "&nbsp;" : char}</span>`
      )
      .join("");

    gsap.from(".registration-heading .char", {
      scrollTrigger: {
        trigger: ".registration-heading",
        start: "top 85%",
      },
      duration: 0.8,
      opacity: 0,
      y: 50,
      rotationX: -90,
      stagger: 0.03,
      ease: "back.out(1.7)",
      delay: 0.3,
    });
  }

  // ===================================
  // EVENT CARDS ANIMATIONS
  // ===================================

  const eventCards = document.querySelectorAll(".category-box");

  eventCards.forEach((card, index) => {
    // Entrance animation with scroll trigger
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      duration: 1,
      y: 100,
      opacity: 0,
      scale: 0.8,
      rotation: index % 2 === 0 ? -5 : 5,
      ease: "power3.out",
      delay: (index % 4) * 0.1,
    });

    // Hover animations for cards
    card.addEventListener("mouseenter", () => {
      gsap.to(card, {
        duration: 0.4,
        scale: 1.05,
        y: -10,
        boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
        ease: "power2.out",
      });

      // Animate event icon on hover
      const icon = card.querySelector(".event-icon");
      gsap.to(icon, {
        duration: 0.6,
        rotation: 360,
        scale: 1.2,
        ease: "back.out(2)",
      });

      // Animate button arrow on hover
      const arrow = card.querySelector(".btn-arrow");
      gsap.to(arrow, {
        duration: 0.3,
        x: 5,
        ease: "power2.out",
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        duration: 0.4,
        scale: 1,
        y: 0,
        boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
        ease: "power2.inOut",
      });

      const icon = card.querySelector(".event-icon");
      gsap.to(icon, {
        duration: 0.4,
        rotation: 0,
        scale: 1,
        ease: "power2.inOut",
      });

      const arrow = card.querySelector(".btn-arrow");
      gsap.to(arrow, {
        duration: 0.3,
        x: 0,
        ease: "power2.inOut",
      });
    });

    // Animate card details on scroll
    const details = card.querySelectorAll(".detail-row");
    details.forEach((detail, i) => {
      gsap.from(detail, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none none",
        },
        duration: 0.6,
        x: -30,
        opacity: 0,
        ease: "power2.out",
        delay: 0.3 + i * 0.1,
      });
    });

    // Button hover effect
    const button = card.querySelector(".register-btn");
    button.addEventListener("mouseenter", () => {
      gsap.to(button, {
        duration: 0.3,
        scale: 1.05,
        ease: "power2.out",
      });
    });

    button.addEventListener("mouseleave", () => {
      gsap.to(button, {
        duration: 0.3,
        scale: 1,
        ease: "power2.inOut",
      });
    });
  });

  // ===================================
  // EVENT DATA SETUP
  // ===================================
  // Event data for all events
  const eventData = [
    { name: "FOOTBALL", fee: "2500", qr: "qr-football.png" },
    { name: "VOLLEYBALL", fee: "1500", qr: "qr-volleyball.png" },
    { name: "THROWBALL", fee: "1500", qr: "qr-throwball.png" },
    { name: "3'S FOOTBALL", fee: "1000", qr: "qr-3s-football.png" },
    { name: "DANCE TROPHY", fee: "3000", qr: "qr-dance.png" },
    { name: "PRODUCT DESIGN", fee: "2500", qr: "qr-product-design.png" },
    { name: "FASHION TROPHY", fee: "4000", qr: "qr-fashion.png" },
    { name: "CARROMS", fee: "250", qr: "qr-carroms.png" },
    { name: "QUIZ", fee: "250", qr: "qr-quiz.png" },
    { name: "CHESS", fee: "250", qr: "qr-chess.png" },
    { name: "BALLOUT", fee: "250", qr: "qr-ballout.png" },
    { name: "SHOOTOUT", fee: "250", qr: "qr-shootout.png" },
    { name: "TUG OF WAR", fee: "1000", qr: "qr-tug-of-war.png" },
    { name: "CLAY MODELLING", fee: "750", qr: "qr-clay.png" },
    { name: "BADMINTON", fee: "1000", qr: "qr-badminton.png" },
    { name: "FACE PAINTING", fee: "1000", qr: "qr-face-painting.png" },
    { name: "E-SPORTS", fee: "250", qr: "qr-esports.png" },
    { name: "SKETCHING", fee: "250", qr: "qr-sketching.png" },
    { name: "PIXOGRAPHY", fee: "250", qr: "qr-pixography.png" },
  ];

  // Add data attributes to all register buttons
  const registerButtons = document.querySelectorAll(".register-btn");
  registerButtons.forEach((button, index) => {
    if (index < eventData.length) {
      button.setAttribute("data-event-name", eventData[index].name);
      button.setAttribute("data-fee", eventData[index].fee);
      button.setAttribute("data-qr-image", eventData[index].qr);
    }
  });

  // Modal elements
  const modal = document.getElementById("registration-modal");
  const modalClose = document.getElementById("modal-close");
  const modalEventTitle = document.getElementById("modal-event-title");
  const modalEventFee = document.getElementById("modal-event-fee");
  const modalPaymentDetails = document.getElementById("modal-payment-details");
  const modalRegForm = document.getElementById("modal-reg-form");

  // Open modal when register button is clicked
  registerButtons.forEach((button, index) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      const eventName = this.getAttribute("data-event-name");
      const eventFee = this.getAttribute("data-fee");
      const qrImage = this.getAttribute("data-qr-image");

      // Get the parent card to determine color
      const parentCard = this.closest(".category-box");
      let colorClass = "box-1"; // default
      if (parentCard) {
        // Extract box class (box-1, box-2, etc.)
        const classes = parentCard.className.split(" ");
        const boxClass = classes.find((c) => c.startsWith("box-"));
        if (boxClass) {
          colorClass = boxClass;
        }
      }

      // Populate modal
      modalEventTitle.textContent = eventName;
      modalEventFee.textContent = `Registration Fee: ₹${eventFee}/-`;

      // Set modal color
      const modalContent = modal.querySelector(".modal-content");
      modalContent.setAttribute("data-color", colorClass);

      // Create payment details HTML
      modalPaymentDetails.innerHTML = `
        <div class="payment-instructions">
          <div class="instruction-step">
            <span class="step-number">1</span>
            <p>Scan the QR code below to complete payment</p>
          </div>
          
          <div class="qr-code-container">
            <img src="placeholders/${qrImage}" alt="${eventName} Payment QR" class="qr-code">
            <p class="qr-label">Scan to Pay ₹${eventFee}/-</p>
          </div>

          <div class="instruction-step">
            <span class="step-number">2</span>
            <p>Fill out the form and enter the Transaction ID</p>
          </div>
        </div>
      `;

      // Reset form
      modalRegForm.reset();

      // Show modal with GSAP animation
      modal.style.display = "flex";
      document.body.style.overflow = "hidden";

      // Animate modal entrance
      gsap.fromTo(
        modalContent,
        {
          scale: 0.5,
          opacity: 0,
          y: 100,
          rotation: -10,
        },
        {
          duration: 0.6,
          scale: 1,
          opacity: 1,
          y: 0,
          rotation: 0,
          ease: "back.out(1.7)",
        }
      );

      // Animate modal header elements
      gsap.from("#modal-event-title", {
        duration: 0.8,
        y: -30,
        opacity: 0,
        ease: "power3.out",
        delay: 0.3,
      });

      gsap.from("#modal-event-fee", {
        duration: 0.8,
        y: -20,
        opacity: 0,
        ease: "power3.out",
        delay: 0.4,
      });

      // Animate payment instructions
      gsap.from(".instruction-step", {
        duration: 0.8,
        x: -50,
        opacity: 0,
        stagger: 0.2,
        ease: "power2.out",
        delay: 0.5,
      });

      // Animate QR code with smooth fade and scale
      gsap.from(".qr-code", {
        duration: 0.8,
        scale: 0.9,
        opacity: 0,
        ease: "power2.out",
        delay: 0.7,
      });
    });
  });

  // Close modal
  function closeModal() {
    const modalContent = modal.querySelector(".modal-content");

    // Animate modal exit
    gsap.to(modalContent, {
      duration: 0.4,
      scale: 0.8,
      opacity: 0,
      y: 50,
      ease: "power2.in",
      onComplete: () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
      },
    });
  }

  modalClose.addEventListener("click", closeModal);

  modal.addEventListener("click", function (e) {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Handle modal form submission
  modalRegForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = new FormData(modalRegForm);
    const college = formData.get("college");
    const teamName = formData.get("teamName");
    const contact = formData.get("contact");
    const blood = formData.get("blood");
    const transaction = formData.get("transaction");
    const accommodation = formData.get("accommodation") === "on";

    const eventName = modalEventTitle.textContent;
    const eventFee = modalEventFee.textContent.match(/₹([0-9]+)/)[1];

    // Validate
    if (!college || !teamName || !contact || !blood || !transaction) {
      alert("Please fill in all required fields!");
      return;
    }

    if (!/^[0-9]{10}$/.test(contact)) {
      alert("Please enter a valid 10-digit contact number!");
      return;
    }

    // Calculate total fee
    let totalFee = parseInt(eventFee);
    if (accommodation) {
      totalFee += 399;
    }

    // Animate submit button success
    const submitBtn = document.querySelector(".modal-submit-btn");
    gsap.to(submitBtn, {
      duration: 0.3,
      scale: 1.2,
      backgroundColor: "#22c55e",
      ease: "power2.out",
      onComplete: () => {
        gsap.to(submitBtn, {
          duration: 0.3,
          scale: 1,
          ease: "power2.inOut",
        });
      },
    });

    // Show success message after animation
    setTimeout(() => {
      alert(
        `Registration Submitted Successfully!\n\n` +
          `Event: ${eventName}\n` +
          `Team/Participant: ${teamName}\n` +
          `College: ${college}\n` +
          `Contact: ${contact}\n` +
          `Blood Group: ${blood}\n` +
          `Accommodation: ${accommodation ? "Yes (+₹399)" : "No"}\n` +
          `Total Amount: ₹${totalFee}/-\n` +
          `Transaction ID: ${transaction}\n\n` +
          `We will verify your payment and contact you shortly.`
      );

      closeModal();
    }, 600);
  });

  // Non-Participant Form
  const nonParticipantForm = document.getElementById("non-participant-form");

  if (nonParticipantForm) {
    // Animate form on scroll
    gsap.from(nonParticipantForm, {
      scrollTrigger: {
        trigger: nonParticipantForm,
        start: "top 80%",
        toggleActions: "play none none none",
      },
      duration: 1,
      y: 80,
      opacity: 0,
      ease: "power3.out",
    });

    // Animate form title
    const formTitle = nonParticipantForm.querySelector("h3");
    if (formTitle) {
      gsap.from(formTitle, {
        scrollTrigger: {
          trigger: nonParticipantForm,
          start: "top 80%",
        },
        duration: 0.8,
        scale: 0.8,
        opacity: 0,
        ease: "back.out(2)",
        delay: 0.3,
      });
    }

    // Animate form groups
    const formGroups = nonParticipantForm.querySelectorAll(
      ".form-group, .radio-group"
    );
    formGroups.forEach((group, i) => {
      gsap.from(group, {
        scrollTrigger: {
          trigger: nonParticipantForm,
          start: "top 75%",
        },
        duration: 0.6,
        x: i % 2 === 0 ? -50 : 50,
        opacity: 0,
        ease: "power2.out",
        delay: 0.5 + i * 0.1,
      });
    });

    // Add focus animations to inputs
    const inputs = nonParticipantForm.querySelectorAll(
      "input:not([type='radio'])"
    );
    inputs.forEach((input) => {
      input.addEventListener("focus", () => {
        gsap.to(input, {
          duration: 0.3,
          scale: 1.02,
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          ease: "power2.out",
        });
      });

      input.addEventListener("blur", () => {
        gsap.to(input, {
          duration: 0.3,
          scale: 1,
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          ease: "power2.inOut",
        });
      });
    });

    nonParticipantForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const formData = new FormData(nonParticipantForm);
      const college = formData.get("college");
      const name = formData.get("name");
      const contact = formData.get("contact");
      const blood = formData.get("blood");
      const registrationType = formData.get("registration-type");
      const transaction = formData.get("transaction");

      if (
        !college ||
        !name ||
        !contact ||
        !blood ||
        !registrationType ||
        !transaction
      ) {
        alert("Please fill in all required fields!");
        return;
      }

      if (!/^[0-9]{10}$/.test(contact)) {
        alert("Please enter a valid 10-digit contact number!");
        return;
      }

      let regType = "";
      let amount = "";
      if (registrationType === "with-stay") {
        regType = "With Accommodation";
        amount = "₹699/-";
      } else {
        regType = "Without Accommodation";
        amount = "₹499/-";
      }

      // Animate success
      const submitBtn = nonParticipantForm.querySelector(".submit-btn");
      if (submitBtn) {
        gsap.to(submitBtn, {
          duration: 0.3,
          scale: 1.1,
          backgroundColor: "#22c55e",
          ease: "power2.out",
        });
      }

      setTimeout(() => {
        alert(
          `Registration Submitted Successfully!\n\n` +
            `Name: ${name}\n` +
            `College: ${college}\n` +
            `Registration Type: ${regType}\n` +
            `Amount: ${amount}\n` +
            `Transaction ID: ${transaction}\n\n` +
            `We will verify your payment and contact you shortly.`
        );

        nonParticipantForm.reset();

        // Smooth scroll to top
        gsap.to(window, {
          duration: 1,
          scrollTo: 0,
          ease: "power3.inOut",
        });
      }, 300);
    });
  }

  // ===================================
  // ADDITIONAL MICRO-INTERACTIONS
  // ===================================

  // Animate prize badges on hover
  document.querySelectorAll(".prize-badge").forEach((badge) => {
    badge.addEventListener("mouseenter", () => {
      gsap.to(badge, {
        duration: 0.3,
        scale: 1.15,
        y: -3,
        ease: "back.out(2)",
      });
    });

    badge.addEventListener("mouseleave", () => {
      gsap.to(badge, {
        duration: 0.3,
        scale: 1,
        y: 0,
        ease: "power2.inOut",
      });
    });
  });

  // Animate modal close button
  const modalCloseBtn = document.querySelector(".modal-close");
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("mouseenter", () => {
      gsap.to(modalCloseBtn, {
        duration: 0.3,
        rotation: 90,
        scale: 1.2,
        ease: "back.out(2)",
      });
    });

    modalCloseBtn.addEventListener("mouseleave", () => {
      gsap.to(modalCloseBtn, {
        duration: 0.3,
        rotation: 0,
        scale: 1,
        ease: "power2.inOut",
      });
    });
  }

  // Add subtle animations to form labels
  document.querySelectorAll(".form-group label").forEach((label) => {
    const input = label.nextElementSibling;
    if (input && input.tagName === "INPUT") {
      input.addEventListener("focus", () => {
        gsap.to(label, {
          duration: 0.3,
          y: -2,
          color: "#000",
          ease: "power2.out",
        });
      });

      input.addEventListener("blur", () => {
        gsap.to(label, {
          duration: 0.3,
          y: 0,
          color: "",
          ease: "power2.inOut",
        });
      });
    }
  });

  // Smooth scroll behavior for any internal links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        gsap.to(window, {
          duration: 1.5,
          scrollTo: {
            y: target,
            offsetY: 50,
            autoKill: true,
          },
          ease: "power3.inOut",
        });
      }
    });
  });

  // Add smooth scrolling to window scroll events
  let scrollTimeout;
  window.addEventListener(
    "scroll",
    () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 100);
    },
    { passive: true }
  );

  // Hero right section - no parallax effects
});
