<template>
  <section id="contact" class="contact-band">
    <div class="editorial-wrap contact-band__inner">
      <div v-reveal>
        <p class="eyebrow">A note from the studio</p>
        <h2>Good digital work starts with <em>curiosity.</em></h2>
      </div>
      <div v-reveal class="contact-band__copy">
        <p>
          The best experiences are rarely about adding more. They come from asking better questions,
          making deliberate choices, and caring about the details people feel — even when they can't see them.
        </p>
        <a href="https://github.com/shim369/Nuxt-WordPress" target="_blank" rel="noopener noreferrer">
          Explore the repository <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-band {
  padding: 88px 0;
  background: #244c42;
  color: #f4f1e9;
  font-family: 'DM Sans', Arial, sans-serif;
}

.contact-band__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, 0.8fr);
  align-items: center;
  gap: 70px;
}

.eyebrow {
  margin: 0 0 18px;
  color: #c5d4bd;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.19em;
  text-transform: uppercase;
}

.contact-band h2 {
  max-width: 700px;
  margin: 0;
  font: 500 clamp(38px, 5vw, 64px)/1.08 'Playfair Display', Georgia, serif;
  letter-spacing: -0.04em;
}

.contact-band h2 em {
  color: #c5d4bd;
  font-weight: 500;
}

.contact-band__copy p {
  margin: 0 0 25px;
  color: rgba(244, 241, 233, 0.78);
  font-size: 12px;
  line-height: 1.9;
}

.contact-band__copy a {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  border: 1px solid rgba(244, 241, 233, 0.52);
  color: #f4f1e9;
  font-size: 10px;
  letter-spacing: 0.12em;
  text-decoration: none;
  text-transform: uppercase;
  transition: background 180ms ease, color 180ms ease;
}

.contact-band__copy a:hover {
  background: #f4f1e9;
  color: #244c42;
}

@media (max-width: 700px) {
  .contact-band {
    padding: 65px 0;
  }

  .contact-band__inner {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
