<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Portofolio Rifky Maulana</title>
  <link rel="stylesheet" href="portfolio.css">
  <link href="https://unpkg.com/aos@next/dist/aos.css" rel="stylesheet">
</head>
<body>

<header>
  <div class="container header-content">
    <div class="profile">
      <img src="images-rifky.jpg" alt="Foto Rifky" onerror="this.style.display='none'">
    </div>
    <div class="intro">
      <h1>Rifky Maulana</h1>
      <p><span class="typed-text"></span></p>
      <a href="logout.php" class="logout-btn">Logout</a>
    </div>
  </div>
</header>

<nav><button class="dark-toggle" onclick="toggleDarkMode()">🌙</button>
</nav>

<nav class="top-nav">
  <a href="#about">About</a>
  <a href="#skills">Skills</a>
  <a href="#projects">Project</a>
  <a href="#contact">Contact</a>
</nav>

<section id="about" data-aos="zoom-out">
  <div class="container">
    <h2>Tentang Saya</h2>
    <p>Saya adalah web developer yang berfokus pada pengembangan website interaktif dan responsif menggunakan HTML, CSS, JavaScript, dan PHP.</p>
  </div>
</section>

<section id="skills" data-aos="fade-right">
  <div class="container">
    <h2>Skill</h2>
    <ul class="skills-list">
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
      <li>PHP</li>
    </ul>
  </div>
</section>

<section id="projects" data-aos="zoom-in">
  <div class="container">
    <h2>Proyek</h2>
    <div class="project-list">
      <div class="project-card">
        <h3>Website Toko Online</h3>
        <p>Website e-commerce sederhana dengan sistem login dan manajemen produk.</p>
      </div>
      <div class="project-card">
        <h3>Landing Page</h3>
        <p>Halaman promosi produk dengan desain responsif.</p>
      </div>
    </div>
  </div>
</section>

<section id="testimoni" data-aos="fade-up">
  <div class="container">
    <h2>Testimoni</h2>
    <div class="testimonial">
      <blockquote>"Rifky sangat membantu dalam proyek website saya. Responsif dan profesional!"</blockquote>
      <p>- Budi, Klien</p>
    </div>
    <div class="testimonial">
      <blockquote>"Kerja sama dengan Rifky luar biasa. Proyek selesai tepat waktu dan sesuai ekspektasi."</blockquote>
      <p>- Ani, Partner</p>
    </div>
  </div>
</section>



<section id="contact" data-aos="fade-up">
  <div class="container">
    <h2>Kontak</h2>
    <form action="send-message.php" method="POST" class="contact-form">
      <input type="text" name="name" placeholder="Nama" required>
      <input type="email" name="email" placeholder="Email" required>
      <textarea name="message" placeholder="Pesan..." rows="5" required></textarea>
      <button type="submit">Kirim</button>
    </form>
  </div>
</section>


<footer>
  <div class="container">
    <p>© 2025 Rifky Maulana. All rights reserved.</p>
  </div>
</footer>

<!-- AOS Library -->
<script src="https://unpkg.com/aos@next/dist/aos.js"></script>
<script>
  AOS.init({
    duration: 1000,
    once: false
  });
</script>

<script>
  function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
  }
</script>


<!-- Shrink Navbar (opsional) -->
<script src="script-1.js"></script>

<script src="https://cdn.jsdelivr.net/npm/typed.js@2.0.12"></script>
<script>
  var typed = new Typed(".intro p", {
    strings: ["Web Developer", "UI Designer", "Freelancer"],
    typeSpeed: 70,
    backSpeed: 40,
    loop: true
  });
</script>

</body>
</html>
