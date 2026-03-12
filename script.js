<script>
  function sendToWhatsApp(event){
    event.preventDefault();

    const name = document.getElementById('name').value;
    const business = document.getElementById('business').value;
    const service = document.getElementById('service').value;
    const details = document.getElementById('details').value;

    const message =
      "مرحبًا، أريد تنفيذ موقع.%0A" +
      "الاسم: " + name + "%0A" +
      "النشاط: " + business + "%0A" +
      "الخدمة: " + service + "%0A" +
      "التفاصيل: " + details;

    window.open("https://wa.me/966554505243?text=" + message, "_blank");
  }

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const backToTop = document.getElementById('backToTop');

  menuToggle.addEventListener('click', function(){
    navLinks.classList.toggle('show');
  });

  window.addEventListener('scroll', function(){
    if(window.scrollY > 300){
      backToTop.style.display = 'flex';
    } else {
      backToTop.style.display = 'none';
    }
  });

  backToTop.addEventListener('click', function(){
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  const sections = document.querySelectorAll('section, .hero, .about-box, .cta-band, .contact-form, .contact-info, .project, .card, .feature-card, .price-card, .testimonial, .faq-item');

  sections.forEach((item) => {
    item.classList.add('reveal');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if(entry.isIntersecting){
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.15
  });

  sections.forEach((item) => {
    observer.observe(item);
  });
</script>