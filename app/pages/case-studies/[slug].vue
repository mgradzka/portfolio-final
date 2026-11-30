<script setup lang="ts">
import { caseStudies, findCaseStudy, type CaseSection } from '~/data/cases'

const route = useRoute()
const item = findCaseStudy(String(route.params.slug))

if (!item) {
  throw createError({ statusCode: 404, statusMessage: 'Case study not found', fatal: true })
}

const index = caseStudies.indexOf(item)
const next = caseStudies[(index + 1) % caseStudies.length]!
const pad = (n: number) => String(n).padStart(2, '0')

useHead({ title: item.name })
useSeoMeta({
  description: item.summary,
  ogTitle: `${item.name} · Martyna Grądzka`,
  ogDescription: item.summary,
  ogImage: `/images/${item.cover}.webp`,
})

// Sub-headings are numbered inside their section: 3.1, 3.2 …
const groupNumber = (section: CaseSection, sectionIndex: number, groupIndex: number) => {
  const n = section.groups.slice(0, groupIndex + 1).filter((g) => g.heading).length
  return `${sectionIndex + 1}.${n}`
}

// "Design goal:" → "Design goal"
const calloutLabel = (label: string) => label.replace(/:\s*$/, '')
const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

// Highlight the section currently in view in the table of contents
const activeSection = ref(item.sections[0]?.id)
let observer: IntersectionObserver | undefined

onMounted(() => {
  // Case study clips autoplay; respect people who asked their system for less motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll<HTMLVideoElement>('.shot video').forEach((v) => {
      v.pause()
      v.controls = true
    })
  }

  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
      if (visible.length) activeSection.value = visible[0]!.target.id
    },
    { rootMargin: '-30% 0px -60% 0px' },
  )
  item.sections.forEach((section) => {
    const el = document.getElementById(section.id)
    if (el) observer!.observe(el)
  })
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <article v-if="item" class="case">
    <div class="container">
      <!-- Intro -->
      <header class="intro">
        <div class="intro__top">
          <NuxtLink to="/case-studies" class="back">
            <Icon name="ph:arrow-left" aria-hidden="true" />
            All work
          </NuxtLink>
          <p class="eyebrow-line">Case study · {{ pad(index + 1) }} / {{ pad(caseStudies.length) }}</p>
        </div>

        <h1 class="intro__title">{{ item.name }}</h1>
        <p class="intro__lead">{{ item.overview }}</p>

        <ul role="list" class="tags">
          <li v-for="d in item.disciplines" :key="d.label" class="tag" :class="`tag--${d.kind}`">{{ d.label }}</li>
        </ul>
      </header>

      <!-- Facts -->
      <dl class="facts">
        <div>
          <dt>Role</dt>
          <dd>{{ item.role }}</dd>
        </div>
        <div>
          <dt>Built with</dt>
          <dd class="facts__tools">{{ item.tools.join(' · ') }}</dd>
        </div>
        <div>
          <dt>Links</dt>
          <dd class="facts__links">
            <a v-for="link in item.links" :key="link.href" :href="link.href" target="_blank" rel="noopener">
              {{ link.label }} <span aria-hidden="true">↗</span>
              <span class="visually-hidden">(opens in a new tab)</span>
            </a>
            <p v-if="item.note" class="facts__note">
              <Icon name="ph:key" aria-hidden="true" />
              {{ item.note }}
            </p>
          </dd>
        </div>
      </dl>

      <!-- Cover -->
      <AppImage :name="item.cover" :alt="item.coverAlt" class="cover" eager />

      <!-- Content -->
      <div class="body" :class="{ 'body--single': item.sections.length <= 1 }">
        <nav v-if="item.sections.length > 1" class="toc" aria-label="On this page">
          <p class="toc__title">On this page</p>
          <ol role="list" class="toc__list">
            <li v-for="(section, s) in item.sections" :key="section.id">
              <a
                :href="`#${section.id}`"
                class="toc__link"
                :class="{ 'toc__link--active': activeSection === section.id }"
                :aria-current="activeSection === section.id ? 'true' : undefined"
              >
                <span class="toc__num">{{ pad(s + 1) }}</span>
                {{ section.title }}
              </a>
            </li>
          </ol>
        </nav>

        <div class="sections">
          <section v-for="(section, s) in item.sections" :id="section.id" :key="section.id" class="cs-section">
            <h2 class="section__title">
              <span v-if="item.sections.length > 1" class="section__num">{{ pad(s + 1) }}</span>
              {{ section.title }}
            </h2>

            <div
              v-for="(group, g) in section.groups"
              :key="g"
              class="group"
              :class="{ 'group--headed': group.heading }"
            >
              <h3 v-if="group.heading" class="group__heading">
                <span v-if="item.sections.length > 1" class="group__num">{{ groupNumber(section, s, g) }}</span>
                {{ group.heading }}
              </h3>

              <template v-for="(block, b) in group.blocks" :key="b">
                <p v-if="block.type === 'text'" class="text">{{ block.text }}</p>

                <blockquote v-else-if="block.type === 'callout'" class="callout">
                  <p class="callout__label">{{ calloutLabel(block.label) }}</p>
                  <p class="callout__text">{{ capitalize(block.text) }}</p>
                </blockquote>

                <ol v-else-if="block.type === 'list'" role="list" class="list">
                  <li v-for="(entry, e) in block.items" :key="entry.title">
                    <span class="list__num" aria-hidden="true">{{ e + 1 }}</span>
                    <span><strong>{{ entry.title }}</strong> {{ entry.text }}</span>
                  </li>
                </ol>

                <div v-else-if="block.type === 'table'" class="table-wrap">
                  <table class="table">
                    <thead>
                      <tr>
                        <th scope="col" class="table__from">{{ block.head[0] }}</th>
                        <th scope="col" class="table__to">{{ block.head[1] }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="row in block.rows" :key="row[0]">
                        <th scope="row">{{ row[0] }}</th>
                        <td>{{ row[1] }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <figure v-else-if="block.type === 'video'" class="shot" v-reveal>
                  <div class="shot__frame shot__video">
                    <video
                      :src="`/videos/${block.src}.mp4`"
                      :poster="`/images/${block.poster}.webp`"
                      :aria-label="block.alt"
                      autoplay
                      muted
                      loop
                      playsinline
                      preload="metadata"
                    />
                  </div>
                  <figcaption v-if="block.caption">{{ block.caption }}</figcaption>
                </figure>

                <figure v-else class="shot" v-reveal>
                  <a :href="`/images/${block.src}.webp`" target="_blank" rel="noopener" class="shot__frame">
                    <AppImage :name="block.src" :alt="block.alt" />
                    <span class="visually-hidden">(open full size in a new tab)</span>
                  </a>
                  <figcaption v-if="block.caption">{{ block.caption }}</figcaption>
                </figure>
              </template>
            </div>
          </section>
        </div>
      </div>

      <!-- Next project -->
      <div class="next-wrap">
        <NuxtLink :to="`/case-studies/${next.slug}`" class="next">
          <span class="next__text">
            <span class="next__label">Next project · {{ pad(caseStudies.indexOf(next) + 1) }}</span>
            <span class="next__name">{{ next.name }}</span>
          </span>
          <Icon name="ph:arrow-up-right" class="next__arrow" aria-hidden="true" />
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
.case {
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
  padding-bottom: clamp(4rem, 9vw, 6rem);
  overflow-x: clip;
}

.eyebrow-line {
  margin: 0;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

a:focus-visible {
  outline: 2px solid var(--blue-text);
  outline-offset: 3px;
}

/* ---------- Intro ---------- */
.intro {
  padding-block: clamp(3rem, 7vw, 4.5rem) clamp(2.5rem, 5vw, 3rem);
}

.intro__top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: clamp(2rem, 5vw, 2.5rem);
}

.back {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  font-size: 0.9375rem;
  color: var(--ink-soft);
  text-decoration: none;
}

.back:hover {
  color: var(--pink-text);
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

.intro__lead {
  max-width: 47.5rem;
  margin: 2rem 0 0;
  font-size: clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem);
  line-height: 1.5;
  color: var(--ink-soft);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.75rem 0 0;
  padding: 0;
}

.tag {
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  font-size: 0.8125rem;
  font-weight: 500;
}

.tag--design { background: var(--pink-tint); color: var(--pink-text); }
.tag--code { background: var(--blue-tint); color: var(--blue-text); }

/* ---------- Facts ---------- */
.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: 2rem;
  margin: 0;
  padding: 1.75rem 0 2.25rem;
  border-top: 1px solid var(--ink);
}

.facts dt {
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.facts dd {
  margin: 0.625rem 0 0;
  font-size: 1.0625rem;
  line-height: 1.5;
}

.facts__tools {
  color: var(--blue-text);
}

.facts__links {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: 0.25rem !important;
}

.facts__links a {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-height: 2.25rem;
  color: var(--ink);
  text-underline-offset: 4px;
}

.facts__links a:hover {
  color: var(--pink-text);
}

.facts__note {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem 0 0;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: var(--pink-tint);
  color: var(--pink-text);
  font-size: 0.875rem;
  font-weight: 500;
}

/* ---------- Cover ---------- */
.cover {
  display: block;
  width: 100%;
  border-radius: 1.25rem;
  background: #ede8e1;
}

/* ---------- Body ---------- */
.body {
  display: grid;
  grid-template-columns: 12.5rem minmax(0, 1fr);
  align-items: start;
  gap: 3rem clamp(3rem, 7vw, 6rem);
  padding-block: clamp(3.5rem, 7vw, 5rem);
}

.body--single {
  grid-template-columns: minmax(0, 1fr);
}

.toc {
  position: sticky;
  top: calc(var(--header-height) + 2rem);
}

.toc__title {
  margin: 0 0 1rem;
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.toc__list {
  display: grid;
  gap: 0.125rem;
  margin: 0;
  padding: 0;
}

.toc__link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 2.5rem;
  font-size: 0.9375rem;
  color: var(--muted);
  text-decoration: none;
  transition: color 0.2s ease;
}

.toc__link:hover {
  color: var(--ink);
}

.toc__num {
  width: 1.25rem;
  font-size: 0.75rem;
}

.toc__link--active {
  color: var(--ink);
  font-weight: 500;
}

.toc__link--active .toc__num {
  color: var(--pink-text);
}

.sections {
  display: grid;
  gap: clamp(4rem, 7vw, 5.5rem);
}

/* Not .section: that global class in main.css adds large padding */
.cs-section {
  display: grid;
  gap: 1.75rem;
  scroll-margin-top: calc(var(--header-height) + 2rem);
}

.section__title {
  display: flex;
  align-items: baseline;
  gap: 1.25rem;
  margin: 0;
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(2.5rem, 1.8rem + 2.2vw, 3.75rem);
  line-height: 1;
  color: var(--ink);
}

.section__num {
  font-family: Inter, sans-serif;
  font-size: 0.875rem;
  color: var(--muted);
}

.group {
  display: grid;
  gap: 1.75rem;
}

.group--headed {
  gap: 1rem;
  padding-top: 2rem;
  border-top: 1px solid var(--rule);
}

.group__heading {
  display: flex;
  align-items: baseline;
  gap: 0.875rem;
  margin: 0;
  font-family: var(--serif);
  font-weight: 400;
  font-size: 2rem;
  line-height: 1.15;
  color: var(--ink);
}

.group__num {
  font-family: Inter, sans-serif;
  font-size: 0.8125rem;
  color: var(--muted);
}

.text {
  max-width: 42.5rem;
  margin: 0;
  font-size: 1.125rem;
  line-height: 1.7;
  color: var(--ink-soft);
}

/* Design goal and similar statements: a pull quote between two rules */
.callout {
  margin: 1.5rem 0 0;
  padding-block: 2.5rem;
  border-top: 1px solid var(--ink);
  border-bottom: 1px solid var(--ink);
}

.callout__label {
  margin: 0 0 1rem;
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--pink-text);
}

.callout__text {
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(2rem, 1.5rem + 1.8vw, 3rem);
  line-height: 1.15;
  color: var(--ink);
}

.list {
  max-width: 42.5rem;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--rule);
}

.list li {
  display: flex;
  gap: 1.25rem;
  padding-block: 1.25rem;
  border-bottom: 1px solid var(--rule);
  font-size: 1.0625rem;
  line-height: 1.6;
  color: var(--ink-soft);
}

.list__num {
  flex: 0 0 1.75rem;
  font-family: var(--serif);
  font-size: 1.5rem;
  line-height: 1.1;
  color: var(--pink-text);
}

.list strong {
  font-weight: 600;
  color: var(--ink);
}

.table-wrap {
  overflow-x: auto;
}

.table {
  width: 100%;
  min-width: 32rem;
  border-collapse: collapse;
  font-size: 1rem;
  line-height: 1.55;
}

.table thead th {
  padding: 0 1.5rem 0.875rem 0;
  text-align: left;
  font-size: 0.8125rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  border-bottom: 1px solid var(--ink);
}

.table__from { width: 38%; color: var(--pink-text); }
.table__to { color: var(--blue-text); }

.table tbody th,
.table tbody td {
  padding: 1.125rem 1.5rem 1.125rem 0;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid var(--rule);
}

.table tbody th {
  font-family: var(--serif);
  font-size: 1.375rem;
  font-weight: 400;
  line-height: 1.25;
  color: var(--ink);
}

.table tbody td {
  color: var(--ink-soft);
}

/* Screenshots: small ones keep their natural size instead of being blurred by upscaling */
.shot {
  margin: 0.75rem 0 0;
}

.shot__frame {
  display: inline-block;
  max-width: 100%;
  vertical-align: top;
  border-radius: 1.25rem;
  overflow: hidden;
  background: #ede8e1;
}

.shot__frame img {
  width: auto;
}

.shot__video {
  display: block;
}

.shot__video video {
  display: block;
  width: 100%;
  height: auto;
}

.shot figcaption {
  margin-top: 0.875rem;
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--muted);
}

@media (max-width: 55rem) {
  .body {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    padding-top: 2rem;
  }

  /* On small screens the table of contents becomes a sticky, scrollable bar */
  .toc {
    top: var(--header-height);
    z-index: 10;
    margin-inline: calc(-1 * var(--gutter));
    padding: 0.75rem var(--gutter);
    background: rgb(247 245 242 / 0.92);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--rule);
  }

  .toc__title {
    display: none;
  }

  .toc__list {
    display: flex;
    gap: 0.5rem;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .toc__link {
    min-height: 2.5rem;
    padding: 0 0.9rem;
    border: 1px solid var(--rule);
    border-radius: 999px;
    white-space: nowrap;
    font-size: 0.875rem;
  }

  .toc__link--active {
    border-color: var(--ink);
    background: var(--ink);
    color: #fff;
  }

  .toc__link--active .toc__num {
    color: #fff;
  }

  .sections {
    padding-top: 2.5rem;
  }
}

/* ---------- Next project ---------- */
/* The rules stay on the container width; the link bleeds past them only on hover */
.next-wrap {
  border-top: 1px solid var(--ink);
  border-bottom: 1px solid var(--ink);
}

.next {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  margin-inline: -1.5rem;
  padding: 3rem 1.5rem;
  color: var(--ink);
  text-decoration: none;
  transition: background-color 0.25s ease, color 0.25s ease;
}

.next__text {
  display: grid;
  gap: 0.625rem;
}

.next__label {
  font-size: 0.8125rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  transition: color 0.25s ease;
}

.next__name {
  font-family: var(--serif);
  font-size: clamp(3rem, 1.8rem + 4vw, 5.5rem);
  line-height: 1;
  letter-spacing: -0.01em;
}

.next__arrow {
  width: 3rem;
  height: 3rem;
  transition: transform 0.25s ease;
}

.next:focus-visible {
  outline-offset: -2px;
}

@media (hover: hover) {
  .next:hover {
    background: var(--pink-text);
    color: #fff;
  }

  .next:hover .next__label {
    color: #fff;
  }

  .next:hover .next__arrow {
    transform: translateX(8px) rotate(45deg);
  }
}
</style>
