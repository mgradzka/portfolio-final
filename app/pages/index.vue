<script setup lang="ts">
import { caseStudies } from '~/data/cases'
import { contact } from '~/data/site'

useHead({ title: 'Martyna Grądzka · Frontend Developer & UX/UI Designer' })
useSeoMeta({
  description:
    'Portfolio of Martyna Grądzka, a frontend developer and UX/UI designer who designs interfaces and builds them.',
  ogTitle: 'Martyna Grądzka · Frontend Developer & UX/UI Designer',
  ogDescription: 'I design interfaces and build them. See my case studies.',
})

const rank = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero container" aria-labelledby="hero-title">
      <div class="hero__grid" aria-hidden="true" />

      <p class="eyebrow-line">Frontend developer &amp; UX/UI designer · Gdańsk</p>

      <h1 id="hero-title" class="hero__title">
        I
        <span class="word">
          <em class="word--design">design</em>
          <!-- A Figma-style selection frame drawn around the word -->
          <span class="frame" aria-hidden="true">
            <span class="frame__handle frame__handle--tl" />
            <span class="frame__handle frame__handle--tr" />
            <span class="frame__handle frame__handle--bl" />
            <span class="frame__handle frame__handle--br" />
            <span class="frame__label">Frame · 412 × 128</span>
          </span>
        </span>
        interfaces<br />
        and
        <span class="word">
          <em class="word--build">build</em>
          <!-- A code-editor caret and a "built" label -->
          <span class="caret" aria-hidden="true" />
          <span class="code-label" aria-hidden="true">&lt;Hero /&gt; built ✓</span>
        </span>
        them.
      </h1>

      <div class="hero__footer">
        <p class="hero__intro">
          I studied Multimedia Design and have spent the last three years working in frontend. I design in Figma and
          build in Vue and React, so the details from the mockup actually make it to the browser.
        </p>
        <div class="button-row">
          <NuxtLink to="/case-studies" class="pill pill--dark">See work</NuxtLink>
          <NuxtLink to="/contact" class="pill pill--outline">Get in touch</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Selected work -->
    <section class="work container" aria-labelledby="work-title">
      <div class="work__head">
        <h2 id="work-title" class="eyebrow-line">Selected work ({{ String(caseStudies.length).padStart(2, '0') }})</h2>
        <p class="legend">
          <span class="legend__item"><span class="dot dot--design" />Design</span>
          <span class="legend__item"><span class="dot dot--code" />Code</span>
        </p>
      </div>

      <ol role="list" class="work__list">
        <li v-for="(item, i) in caseStudies" :key="item.slug" class="row">
          <NuxtLink :to="`/case-studies/${item.slug}`" class="row__link">
            <span class="row__num">{{ rank(i) }}</span>
            <span class="row__name">{{ item.name }}</span>
            <span class="row__tags">
              <span v-for="d in item.disciplines" :key="d.label" class="tag" :class="`tag--${d.kind}`">
                {{ d.label }}
              </span>
            </span>
            <Icon name="ph:arrow-up-right" class="row__arrow" aria-hidden="true" />
          </NuxtLink>
        </li>
      </ol>
      <p class="work__note">Pink = design, blue = code. Every project shows which side of the work I did.</p>
    </section>

    <!-- Contact -->
    <section class="talk container" aria-labelledby="talk-title">
      <p class="eyebrow-line">Have a project or a role in mind?</p>
      <h2 id="talk-title" class="talk__title">
        <NuxtLink to="/contact">Let’s talk <em>→</em></NuxtLink>
      </h2>
      <a :href="`mailto:${contact.email}`" class="talk__email">{{ contact.email }}</a>
    </section>
  </div>
</template>

<style scoped>
.home {
  --paper: #f7f5f2;
  --ink: #1a1a1a;
  --ink-soft: #3d3a36;
  --muted: #5f5a54;
  --rule: #ddd8d0;
  --pink-tint: #f6e1e9;
  --blue-tint: #e3f1f7;
  --serif: 'Instrument Serif', Georgia, serif;

  background: var(--paper);
  color: var(--ink);
  font-family: Inter, system-ui, sans-serif;
  /* The dot grid reaches past the container edges; don't let it cause sideways scrolling */
  overflow-x: clip;
}

.eyebrow-line {
  margin: 0 0 2.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

/* ---------- Hero ---------- */
.hero {
  position: relative;
  padding-block: clamp(6rem, 14vw, 11rem) clamp(6rem, 12vw, 9rem);
}

/* Dot grid like a design canvas, fading towards the edges */
.hero__grid {
  position: absolute;
  inset: 1rem -5% 0;
  pointer-events: none;
  background-image: radial-gradient(#d6cfc4 1.2px, transparent 1.2px);
  background-size: 28px 28px;
  -webkit-mask-image: radial-gradient(ellipse at 40% 50%, #000 30%, transparent 72%);
  mask-image: radial-gradient(ellipse at 40% 50%, #000 30%, transparent 72%);
}

.hero > *:not(.hero__grid) {
  position: relative;
}

.hero__title {
  margin: 0;
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(3.5rem, 1.5rem + 8vw, 8.75rem);
  line-height: 0.95;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.word {
  position: relative;
  display: inline-block;
}

.word--design {
  color: var(--pink-text);
}

.word--build {
  color: var(--blue-text);
}

.frame {
  position: absolute;
  inset: 6% -0.12em -2%;
  border: 1.5px solid var(--pink);
  pointer-events: none;
  animation: frame-in 7s ease-in-out infinite;
}

.frame__handle {
  position: absolute;
  width: 12px;
  height: 12px;
  background: #fff;
  border: 1.5px solid var(--pink);
  animation: handle-in 7s ease-in-out infinite;
}

.frame__handle--tl { left: -7px; top: -7px; }
.frame__handle--tr { right: -7px; top: -7px; }
.frame__handle--bl { left: -7px; bottom: -7px; }
.frame__handle--br { right: -7px; bottom: -7px; }

.frame__label,
.code-label {
  position: absolute;
  left: -1px;
  padding: 3px 8px;
  font: 500 0.8125rem/1.4 Inter, sans-serif;
  font-style: normal;
  letter-spacing: 0;
  color: #fff;
  white-space: nowrap;
}

.frame__label {
  top: -2.1rem;
  background: var(--pink-text);
}

.caret {
  display: inline-block;
  width: 0.04em;
  min-width: 3px;
  height: 0.8em;
  margin-left: 0.06em;
  vertical-align: -0.04em;
  background: var(--blue-text);
  animation: blink 1s steps(1) infinite;
}

.code-label {
  top: calc(100% + 4px);
  border-radius: 4px;
  background: var(--blue-text);
  font-family: ui-monospace, Menlo, Consolas, monospace;
  animation: label-in 7s ease-in-out infinite;
}

@keyframes frame-in {
  0%, 8% { opacity: 0; transform: scale(1.06); }
  16%, 82% { opacity: 1; transform: scale(1); }
  92%, 100% { opacity: 0; }
}

@keyframes handle-in {
  0%, 12% { transform: scale(0); }
  20%, 82% { transform: scale(1); }
  92%, 100% { transform: scale(0); }
}

@keyframes blink {
  50% { opacity: 0; }
}

@keyframes label-in {
  0%, 40% { opacity: 0; transform: translateY(6px); }
  50%, 86% { opacity: 1; transform: none; }
  96%, 100% { opacity: 0; }
}

/* Calm, static version: the frame and label stay visible, nothing moves */
@media (prefers-reduced-motion: reduce) {
  .frame, .frame__handle, .caret, .code-label {
    animation: none;
  }
}

.hero__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
  margin-top: clamp(4rem, 9vw, 7rem);
}

.button-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

/* Pill buttons from the mockup: dark filled and outlined */
.pill {
  display: inline-flex;
  align-items: center;
  padding: 1rem 1.75rem;
  border: 1.5px solid var(--ink);
  border-radius: 999px;
  font-size: 1rem;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.pill--dark {
  background: var(--ink);
  color: #fff;
}

.pill--dark:hover {
  background: var(--pink-text);
  border-color: var(--pink-text);
}

.pill--outline {
  background: transparent;
  color: var(--ink);
}

/* Stays light on hover so it never looks like the dark See work button */
.pill--outline:hover {
  background: var(--pink-tint);
  border-color: var(--pink-text);
  color: var(--pink-text);
}

.pill:focus-visible {
  outline: 2px solid var(--blue-text);
  outline-offset: 3px;
}

.hero__intro {
  max-width: 30rem;
  margin: 0;
  font-size: 1.125rem;
  line-height: 1.6;
  color: var(--ink-soft);
}

/* ---------- Selected work ---------- */
.work {
  padding-bottom: clamp(4rem, 10vw, 7rem);
}

.work__head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--ink);
}

.work__head .eyebrow-line {
  margin: 0;
}

.legend {
  display: flex;
  gap: 1.25rem;
  margin: 0;
  font-size: 0.875rem;
  color: var(--muted);
}

.legend__item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.dot--design { background: var(--pink); }
.dot--code { background: var(--blue); }

.work__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.row {
  border-bottom: 1px solid var(--rule);
}

.row:last-child {
  border-bottom-color: var(--ink);
}

.row__link {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 2rem;
  padding: 1.75rem 1.5rem;
  margin-inline: -1.5rem;
  color: var(--ink);
  text-decoration: none;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.row__num {
  width: 3rem;
  font-size: 0.875rem;
  color: var(--muted);
}

.row__name {
  flex: 1 1 22rem;
  font-family: var(--serif);
  font-size: clamp(2.125rem, 1.4rem + 2.4vw, 4rem);
  line-height: 1;
  letter-spacing: -0.01em;
}

.row__tags {
  flex: 0 1 18rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  font-size: 0.8125rem;
  font-weight: 500;
}

.tag--design { background: var(--pink-tint); color: var(--pink-text); }
.tag--code { background: var(--blue-tint); color: var(--blue-text); }

.row__arrow {
  width: 1.75rem;
  height: 1.75rem;
  transition: transform 0.25s ease;
}

.row__link:focus-visible {
  outline: 2px solid var(--blue-text);
  outline-offset: -2px;
}

/* Hover state only for devices with a real pointer; on touch the row is a plain link */
@media (hover: hover) {
  .row__link:hover {
    background: var(--pink);
    color: #fff;
  }

  .row__link:hover .row__num,
  .row__link:hover .row__name,
  .row__link:hover .row__arrow {
    color: #fff;
  }

  .row__link:hover .tag {
    background: #fff;
  }

  /* The arrow turns to point right and slides sideways */
  .row__link:hover .row__arrow {
    transform: translateX(8px) rotate(45deg);
  }
}

.work__note {
  margin: 1.1rem 0 0;
  font-size: 0.875rem;
  color: var(--muted);
}

/* ---------- Let's talk ---------- */
.talk {
  padding-block: clamp(4rem, 9vw, 6rem);
}

.talk__title {
  margin: 0 0 1.5rem;
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(2.75rem, 1.5rem + 5vw, 5.5rem);
  line-height: 1;
}

.talk__title a {
  color: var(--ink);
  text-decoration: none;
}

.talk__title em {
  color: var(--pink-text);
  display: inline-block;
  transition: transform 0.25s ease;
}

.talk__title a:hover em {
  transform: translateX(8px);
}

.talk__email {
  font-size: 1.125rem;
  color: var(--ink-soft);
  text-underline-offset: 0.25em;
}
</style>
