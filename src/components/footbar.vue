<template>
  <footer class="footer bg-dark text-light">
    <div class="container py-4">
      <div class="row align-items-center">

        <!-- Left: Copyright -->
        <div class="col-md-6 text-center text-md-start mb-3 mb-md-0">
          © 2026 <strong>Nadar Portfolio</strong>
        </div>

        <!-- Right: Contact & Social -->
        <div class="col-md-6">
          <ul class="footer-icons d-flex justify-content-center justify-content-md-end gap-4 mb-0">
            <!-- Phone -->
            <li>
              <a href="tel:+6285883636306" class="footer-link">
                <i class="bi bi-telephone"></i>
              </a>
            </li>

            <!-- Instagram -->
            <li>
              <a href="https://www.instagram.com/nadaralimusa/" target="_blank" class="footer-link">
                <i class="bi bi-instagram"></i>
              </a>
            </li>
          </ul>
        </div>

      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-icons {
  list-style: none;
  padding: 0;
}

.footer-link {
  color: #ffffff;
  font-size: 22px;
  transition: color 0.3s ease, transform 0.3s ease;
}

.footer-link:hover {
  color: #f6390e;
  transform: translateY(-3px);
}
</style>
