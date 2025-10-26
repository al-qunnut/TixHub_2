<template>
  <section class="hero">
    <!-- decorative circles -->
    <div class="decor circle circle-1" aria-hidden></div>
    <div class="decor circle circle-2" aria-hidden></div>

    <!-- wave background SVG -->
    <svg class="hero-wave" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden>
      <path fill="#0b6ef6" fill-opacity="0.12" d="M0,96L80,96C160,96,320,96,480,106.7C640,117,800,139,960,154.7C1120,171,1280,181,1360,186.7L1440,192L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
      <path fill="#0b6ef6" fill-opacity="0.08" d="M0,128L80,128C160,128,320,128,480,138.7C640,149,800,171,960,186.7C1120,203,1280,213,1360,218.7L1440,224L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
    </svg>

    <div class="container hero-inner">
      <div class="hero-content">
        <h1 class="hero-title">Sell, manage and track tickets easily with tixhub</h1>
        <p class="hero-sub">A modern ticket management platform for events of all sizes. Clean interface, powerful controls and effortless selling.</p>
        <div class="hero-ctas">
          <router-link to="/get-started" class="btn btn-primary btn-lg">Get Started</router-link>
          <router-link to="/about" class="btn btn-ghost">Learn More</router-link>
        </div>
      </div>

      <aside class="hero-visual">
        <div class="card">
          <div class="card-header">Upcoming Event</div>
          <div class="card-body">
            <div class="event-title">Acoustic Night</div>
            <div class="event-meta">Nov 7 · Downtown Hall</div>
          </div>
        </div>
        <div class="decor box-decor" aria-hidden></div>
      </aside>
    </div>
  </section>

  <section class="features">
    <div class="container features-grid">
      <div class="feature-card">
        <h3>Easy Setup</h3>
        <p>Launch an event in minutes with simple tools and templates.</p>
      </div>
      <div class="feature-card">
        <h3>Ticketing Tools</h3>
        <p>Manage pricing, seating and access controls from one dashboard.</p>
      </div>
      <div class="feature-card">
        <h3>Analytics</h3>
        <p>Real-time sales tracking and attendee insights to grow your events.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
// Home page is static for now
</script>

<!-- styles live in App.vue (global) or style.css; keep Home.vue clean -->
