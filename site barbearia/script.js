const siteHeader = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

window.addEventListener("scroll", () => {
  if (window.scrollY > 18) {
    siteHeader.classList.add("is-scrolled");
  } else {
    siteHeader.classList.remove("is-scrolled");
  }
});

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  document.querySelectorAll(".mobile-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
}

const bookingDays = document.querySelectorAll(".booking-day");
const bookingTimesContainer = document.getElementById("bookingTimes");
const selectedDayLabel = document.getElementById("selectedDayLabel");

bookingDays.forEach((dayButton) => {
  dayButton.addEventListener("click", () => {
    bookingDays.forEach((button) => button.classList.remove("is-active"));
    dayButton.classList.add("is-active");

    const selectedDay = dayButton.dataset.day;
    const times = dayButton.dataset.times.split(",");

    selectedDayLabel.textContent = selectedDay;
    bookingTimesContainer.innerHTML = "";

    times.forEach((time) => {
      const timeButton = document.createElement("button");
      timeButton.type = "button";
      timeButton.className = "booking-time";
      timeButton.textContent = time.trim();
      bookingTimesContainer.appendChild(timeButton);
    });
  });
});

const phoneInput = document.getElementById("telefone");

if (phoneInput) {
  phoneInput.addEventListener("input", (event) => {
    let value = event.target.value.replace(/\D/g, "").slice(0, 11);

    if (value.length > 10) {
      value = value.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, "($1) $2-$3");
    } else if (value.length > 6) {
      value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
    } else if (value.length > 2) {
      value = value.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
    } else if (value.length > 0) {
      value = value.replace(/^(\d*)/, "($1");
    }

    event.target.value = value;
  });
}

const courseForm = document.getElementById("courseForm");
const formStatus = document.getElementById("formStatus");

if (courseForm && formStatus) {
  courseForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    formStatus.textContent = "Enviando...";
    formStatus.className = "form-status";

    const submitButton = courseForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    try {
      const formData = new FormData(courseForm);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        formStatus.textContent = "Mensagem enviada com sucesso. Em breve entraremos em contato.";
        formStatus.className = "form-status success";
        courseForm.reset();
      } else {
        formStatus.textContent = "Não foi possível enviar agora. Verifique a chave da Web3Forms.";
        formStatus.className = "form-status error";
      }
    } catch (error) {
      formStatus.textContent = "Erro ao enviar. Tente novamente em instantes.";
      formStatus.className = "form-status error";
    } finally {
      submitButton.disabled = false;
    }
  });
}