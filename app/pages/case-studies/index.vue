<script setup lang="ts">
import { caseStudies } from '~/data/cases'

useHead({ title: 'Work · Martyna Grądzka' })
useSeoMeta({
  description:
    'Projects by Martyna Grądzka: UI design and frontend for a hiking map, a custom Shopify webshop, a full-stack task portal and a React app.',
})

type Filter = 'all' | 'design' | 'code'

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'design', label: 'Design' },
  { id: 'code', label: 'Code' },
]

const active = ref<Filter>('all')

const shown = computed(() =>
  active.value === 'all'
    ? caseStudies
    : caseStudies.filter((item) => item.disciplines.some((d) => d.kind === active.value)),
)

const count = String(caseStudies.length).padStart(2, '0')
</script>

<template>
  <div class="work-page">
    <section class="intro container" aria-labelledby="work-title">
      <div>
        <p class="eyebrow-line">Work · {{ count }} projects</p>
        <h1 id="work-title" class="intro__title">
          Things I’ve<br />
          <em class="word--design">designed</em> and <em class="word--build">built</em>
        </h1>
      </div>

      <div role="group" aria-label="Filter projects" class="filters">
        <button
          v-for="f in filters"
          :key="f.id"
          type="button"
          class="filter"
          :class="`filter--${f.id}`"
          :aria-pressed="active === f.id"
          @click="active = f.id"
        >
          {{ f.label }}
        </button>
      </div>
    </section>

    <section class="container" aria-label="Projects">
      <p class="visually-hidden" aria-live="polite">{{ shown.length }} projects shown</p>
      <ul role="list" class="grid">
        <li
          v-for="(item, i) in shown"
          :key="item.slug"
          class="card"
          :class="{ 'card--featured': active === 'all' && i === 0 }"
        >
          <NuxtLink :to="`/case-studies/${item.slug}`" class="card__link">
            <span class="card__thumb">
              <AppImage :name="item.cover" alt="" :eager="i === 0" />
            </span>
            <span class="card__name">{{ item.name }}</span>
            <span class="card__desc">{{ item.summary }}</span>
            <span class="card__tags">
              <span v-for="d in item.disciplines" :key="d.label" class="tag" :class="`tag--${d.kind}`">
                {{ d.label }}
              </span>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section class="talk container" aria-labelledby="talk-title">
      <p class="eyebrow-line">Have a project or a role in mind?</p>
      <h2 id="talk-title" class="talk__title">
        <NuxtLink to="/contact">Let’s talk <em>→</em></NuxtLink>
      </h2>
    </section>
  </div>
</template>

<style scoped>
.work-page {
  --paper: #f7f5f2;
  --ink: #1a1a1a;
  --ink-soft: #3d3a36;
  --muted: #5f5a54;
  --pink-tint: #f6e1e9;
  --blue-tint: #e3f1f7;
  --serif: 'Instrument Serif', Georgia, serif;

  background: var(--paper);
  color: var(--ink);
  font-family: Inter, system-ui, sans-serif;
}

.eyebrow-line {
  margin: 0 0 1.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

/* ---------- Intro ---------- */
.intro {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
  padding-block: clamp(4.5rem, 10vw, 7.5rem) clamp(2.5rem, 5vw, 3.5rem);
}

.intro__title {
  margin: 0;
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(3.25rem, 1.5rem + 6.5vw, 8rem);
  line-height: 0.95;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.word--design { color: var(--pink-text); }
.word--build { color: var(--blue-text); }

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.filter {
  --c: var(--ink);
  min-height: 44px;
  padding: 0 1.25rem;
  border: 1px solid var(--c);
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  font: 500 0.9375rem Inter, sans-serif;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.filter--design { --c: var(--pink); }
.filter--code { --c: var(--blue-text); }

.filter[aria-pressed='true'] {
  background: var(--c);
  color: #fff;
}

.filter:focus-visible {
  outline: 2px solid var(--blue-text);
  outline-offset: 3px;
}

/* ---------- Grid ---------- */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 26rem), 1fr));
  gap: 2.5rem 2rem;
  margin: 0;
  padding: 0 0 clamp(4rem, 9vw, 7rem);
  list-style: none;
}

.card--featured {
  grid-column: 1 / -1;
}

.card__link {
  display: flex;
  flex-direction: column;
  color: var(--ink);
  text-decoration: none;
}

.card__thumb {
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 4 / 3;
  padding: clamp(1rem, 3vw, 2rem);
  border-radius: 20px;
  background: #ede8e1;
  overflow: hidden;
}

.card--featured .card__thumb {
  aspect-ratio: 16 / 9;
  padding: 0;
}

.card__thumb :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.4s ease;
}

.card--featured .card__thumb :deep(img) {
  object-fit: cover;
}

.card__name {
  margin-top: 1.25rem;
  font-family: var(--serif);
  font-size: clamp(1.875rem, 1.5rem + 1vw, 2.25rem);
  line-height: 1.1;
}

.card__desc {
  margin-top: 0.5rem;
  max-width: 35rem;
  font-size: 1rem;
  line-height: 1.55;
  color: var(--ink-soft);
}

.card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.tag {
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  font-size: 0.8125rem;
  font-weight: 500;
}

.tag--design { background: var(--pink-tint); color: var(--pink-text); }
.tag--code { background: var(--blue-tint); color: var(--blue-text); }

.card__link:focus-visible {
  outline: 2px solid var(--blue-text);
  outline-offset: 6px;
  border-radius: 20px;
}

@media (hover: hover) {
  .card__link:hover .card__name {
    color: var(--pink-text);
  }

  .card__link:hover .card__thumb :deep(img) {
    transform: scale(1.03);
  }
}

@media (prefers-reduced-motion: reduce) {
  .card__thumb :deep(img) {
    transition: none;
  }
}

/* ---------- Let's talk ---------- */
.talk {
  padding-block: 0 clamp(4rem, 9vw, 6rem);
}

.talk__title {
  margin: 0;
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
  display: inline-block;
  color: var(--pink-text);
  transition: transform 0.25s ease;
}

.talk__title a:hover em {
  transform: translateX(8px);
}
</style>
