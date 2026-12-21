<template>
  <section id="showcase" class="showcase-section">
    <div class="editorial-wrap">
      <header v-reveal class="section-heading">
        <div>
          <p class="eyebrow">Inside this journal / 02</p>
          <h2 class="section-title">Made with intention.</h2>
        </div>
        <p class="section-intro">The architecture, motion and visual choices behind this Nuxt and WordPress journal.</p>
      </header>

      <div class="showcase-grid">
        <article v-for="(project, index) in projects" :key="project.title" v-reveal="index * 0.1" class="project-card">
          <div class="project-visual" :class="`project-visual--${index + 1}`" aria-hidden="true">
            <span class="visual-label">{{ project.mark }}</span>
          </div>
          <div class="project-body">
            <div class="project-top">
              <span>{{ project.type }}</span>
              <b>{{ String(index + 1).padStart(2, '0') }}</b>
            </div>
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const projects = [
  {
    title: 'Nuxt + WordPress publishing',
    type: '01 — Architecture',
    mark: 'Nuxt × WP',
    description: 'WordPress REST API content rendered through a Nuxt editorial frontend.',
  },
  {
    title: 'Hero parallax',
    type: '02 — Interaction',
    mark: 'Slow scroll',
    description: 'At wider widths, the desk photo and latest-article card move at different speeds as you scroll.',
  },
  {
    title: 'Editorial interface',
    type: '03 — Visual language',
    mark: 'Editorial',
    description: 'Playfair headings, a quiet palette and responsive article layouts shape the reading experience.',
  },
]
</script>

<style scoped>
.showcase-section {
  padding: 88px 0 96px;
  background: #e9ece4;
  color: #202d29;
  font-family: 'DM Sans', Arial, sans-serif;
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 32px;
  margin-bottom: 37px;
}

.eyebrow {
  margin: 0;
  color: #244c42;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.19em;
  text-transform: uppercase;
}

.section-title {
  margin: 9px 0 0;
  color: #244c42;
  font: 500 clamp(38px, 4vw, 52px)/1.05 'Playfair Display', Georgia, serif;
  letter-spacing: -0.04em;
}

.section-intro {
  max-width: 310px;
  margin: 0;
  color: #69736c;
  font-size: 12px;
  line-height: 1.8;
}

.showcase-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.project-card {
  min-width: 0;
  background: #fbfaf6;
}

.project-visual {
  position: relative;
  display: flex;
  height: 215px;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #253b35;
  color: #dce7d8;
}

.project-visual--2 {
  background: #d8dfd2;
  color: #315447;
}

.project-visual--3 {
  background: #d9d2c6;
  color: #35443d;
}

.project-visual::before {
  position: absolute;
  width: 170px;
  height: 170px;
  border: 1px solid currentColor;
  border-radius: 50%;
  content: '';
  opacity: 0.35;
}

.project-visual::after {
  position: absolute;
  width: 230px;
  height: 1px;
  background: currentColor;
  content: '';
  opacity: 0.35;
  transform: rotate(-35deg);
}

.visual-label {
  position: relative;
  z-index: 1;
  font: italic 44px 'Playfair Display', Georgia, serif;
  letter-spacing: -0.05em;
}

.project-body {
  padding: 21px 22px 23px;
}

.project-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.project-top span {
  color: #7c887e;
  font-size: 9px;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.project-top b {
  color: #8b998c;
  font: italic 16px 'Playfair Display', Georgia, serif;
  font-weight: 500;
}

.project-card h3 {
  margin: 0 0 7px;
  color: #244c42;
  font: 500 21px 'Playfair Display', Georgia, serif;
}

.project-card p {
  margin: 0;
  color: #69736c;
  font-size: 11px;
  line-height: 1.7;
}

@media (max-width: 800px) {
  .showcase-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .showcase-section {
    padding: 65px 0;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 15px;
  }

  .section-intro {
    max-width: 100%;
  }

  .showcase-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .project-visual {
    height: 190px;
  }
}
</style>
