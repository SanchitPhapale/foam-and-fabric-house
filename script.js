
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

// Function to close mobile navigation
function closeMobileMenu() {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

// Toggle menu when hamburger button is clicked
menuToggle.addEventListener("click", (event) => {
  event.stopPropagation();

  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

// Close menu when clicking anywhere outside the menu
document.addEventListener("click", (event) => {
  const clickedInsideMenu = mainNav.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedToggle) {
    closeMobileMenu();
  }
});

// Close menu when scrolling
window.addEventListener("scroll", () => {
  closeMobileMenu();
}, { passive: true });

// Close menu when clicking any navigation link
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    closeMobileMenu();
  });
});


// Product category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    productCards.forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});


// Product enquiry buttons take customers to the contact form and preselect the product.
const productSelect = document.getElementById("productSelect");
const messageField = document.getElementById("messageField");

document.querySelectorAll(".enquire, [data-enquiry]").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product || button.dataset.enquiry || "";
    if (productSelect) {
      const match = [...productSelect.options].find(option =>
        option.value.toLowerCase().includes(product.toLowerCase()) ||
        product.toLowerCase().includes(option.value.toLowerCase())
      );
      productSelect.value = match ? match.value : "Other";
    }
    if (messageField && product) {
      messageField.value = `I am interested in: ${product}. Please share details and an estimated quotation.`;
    }
  });
});



// Contact form: open Gmail with the enquiry prefilled.

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    console.log("NEW EMAIL CODE IS RUNNING");

    const form = new FormData(enquiryForm);

    const name = (form.get("name") || "").trim();
    const phone = (form.get("phone") || "").trim();
    const product = form.get("product") || "General enquiry";
    const message = (form.get("message") || "").trim();

    const businessEmail = "sanjaywarkad@gmail.com";

    const subject = `Website Enquiry - ${product}`;

    const body = `Hello Foam & Fabric House,

My name is ${name}.
Phone: ${phone}
Interested in: ${product}

Details: ${message}

Please contact me.

Thank you.`;

    const gmailURL =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      "&to=" + encodeURIComponent(businessEmail) +
      "&su=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    // Open Gmail in the current tab
    window.location.href = gmailURL;
  });
}



// Automatically update copyright year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
