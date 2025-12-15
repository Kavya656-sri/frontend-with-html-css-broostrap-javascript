const currentPage = window.location.pathname.split("/").pop();

    const navLinks = document.querySelectorAll(".nav-link");

    
    navLinks.forEach(link => {
      const href = link.getAttribute("href");
      if (href === currentPage || (href === "home.html" && currentPage === "")) {
        link.classList.add("active");
      }
    });