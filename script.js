// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Phone menu =====
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("site-nav");

function setMenu(open) {
  siteNav.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
}

navToggle.addEventListener("click", () => {
  setMenu(!siteNav.classList.contains("open"));
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteNav.classList.contains("open")) {
    setMenu(false);
    navToggle.focus();
  }
});

// ===== Quote form (only on quote.html) =====
const quoteForm = document.getElementById("quote-form");
if (quoteForm) setUpQuoteForm(quoteForm);

function setUpQuoteForm(form) {
  const thanks = document.getElementById("thanks");
  const formError = document.getElementById("form-error");
  const submitButton = form.querySelector("button[type=submit]");
  const submitText = submitButton.textContent;
  const serviceSelect = document.getElementById("service");
  const dateInput = document.getElementById("date");
  const requiredFields = [...form.querySelectorAll("[required]")];

  // We show our own messages instead of the browser's pop-ups
  form.noValidate = true;

  // Today as YYYY-MM-DD in the visitor's own time zone
  function today() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
  }

  dateInput.min = today();

  // Links like quote.html?service=deep choose that service for you
  const wanted = new URLSearchParams(location.search).get("service");
  const match = [...serviceSelect.options].find(
    (option) => wanted && option.dataset.service === wanted
  );
  if (match) serviceSelect.value = match.value;

  const emptyMessages = {
    name: "Please enter your name.",
    email: "Please enter your email.",
    phone: "Please enter your phone number.",
    service: "Please choose a service.",
    "home-size": "Please choose your home size.",
    date: "Please choose a date.",
  };

  // Returns an error message, or "" when the field is fine
  function getError(field) {
    const value = field.value.trim();

    // A half-typed date counts as empty, so check for that first
    if (field.validity.badInput) return "Please enter a full, valid date.";
    if (!value) return emptyMessages[field.id];
    if (field.id === "email" && !field.validity.valid) {
      return "Please enter a valid email, like name@example.com.";
    }
    if (field.id === "phone" && value.replace(/\D/g, "").length < 10) {
      return "Please enter a phone number with at least 10 digits.";
    }
    if (field.id === "date" && value < today()) {
      return "Please choose today or a later date.";
    }
    return "";
  }

  function checkField(field) {
    const message = getError(field);
    document.getElementById(`${field.id}-error`).textContent = message;
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
    return !message;
  }

  // Once a field is marked wrong, update it as the visitor fixes it
  requiredFields.forEach((field) => {
    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) checkField(field);
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;
    formError.textContent = "";

    const invalidFields = requiredFields.filter((field) => !checkField(field));
    if (invalidFields.length > 0) {
      invalidFields[0].focus();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending…";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        form.reset();
        form.hidden = true;
        thanks.hidden = false;
        thanks.focus();
        thanks.scrollIntoView({ block: "center" });
      } else {
        formError.textContent =
          "Sorry, we couldn't send your request. Please try again in a moment.";
      }
    } catch {
      formError.textContent =
        "We couldn't connect. Please check your internet and try again.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = submitText;
    }
  });

  document.getElementById("send-another").addEventListener("click", () => {
    thanks.hidden = true;
    form.hidden = false;
    form.elements.name.focus();
  });
}
