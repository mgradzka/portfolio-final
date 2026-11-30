<script setup lang="ts">
useHead({ title: 'About' })
useSeoMeta({
  description:
    'Get to know Martyna Grądzka: a frontend developer with a designer’s eye, who loves the mountains and ski jumping.',
})

const skills = [
  {
    kind: 'design',
    label: 'Design',
    items: ['User research & interviews', 'Information architecture', 'Wireframes & prototypes', 'High-fidelity UI in Figma'],
  },
  {
    kind: 'code',
    label: 'Code',
    items: ['Vue, Nuxt, React, Next.js', 'TypeScript & JavaScript', 'Accessible, responsive CSS', 'REST APIs, Git'],
  },
]

const experience = [
  {
    when: '3 years',
    what: 'Frontend Developer',
    where: 'Degree',
    // Pink = design, blue = code, as everywhere else on the site
    tags: [
      { label: 'UI design', kind: 'design' },
      { label: 'Frontend', kind: 'code' },
    ],
  },
  { when: '6 months', what: 'Frontend Intern', where: 'DigiShares' },
  { when: 'Education', what: 'Multimedia Design', where: 'UCN, Aalborg' },
]
</script>

<template>
  <div class="about">
    <!-- Intro -->
    <header class="intro container">
      <div class="intro__text">
        <p class="eyebrow-line">About</p>
        <h1 class="intro__title">Nice to <em>meet</em> you.</h1>
        <p class="intro__lead">
          I’m Martyna — a frontend developer with a designer’s eye.
        </p>
      </div>
    </header>

    <!-- Background + skills -->
    <section class="block block--strong container" aria-labelledby="background-title">
      <div>
        <h2 id="background-title" class="label">Background</h2>
        <div class="prose">
          <p>
            For the last three years I’ve worked as a frontend developer at Degree, building websites and web apps.
            Alongside the code, I designed features in Figma - from early mockups to the final UI - and then built
            many of them myself.
          </p>
          <p>
            I like working where design meets code: turning a design into an interface that looks good, works well
            and is easy to use. Thanks to my design background, I notice the details that make a product feel right
            for the people using it.
          </p>
          <p>
            My adventure with code started at UCN in Aalborg, where I studied Multimedia Design, followed by a
            six-month frontend internship working mainly with React.
          </p>
        </div>
      </div>

      <div class="skills">
        <div v-for="group in skills" :key="group.kind" class="skill" :class="`skill--${group.kind}`">
          <h3 class="skill__title"><span class="skill__dot" aria-hidden="true" />{{ group.label }}</h3>
          <ul role="list" class="skill__list">
            <li v-for="item in group.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Experience -->
    <section class="block container" aria-labelledby="experience-title">
      <h2 id="experience-title" class="label">Experience</h2>
      <ul role="list" class="timeline">
        <li v-for="row in experience" :key="row.what" class="timeline__row">
          <span class="timeline__when">{{ row.when }}</span>
          <span class="timeline__role">
            <span class="timeline__what">{{ row.what }}</span>
            <span v-if="row.tags" class="timeline__tags">
              <span v-for="tag in row.tags" :key="tag.label" class="tag" :class="`tag--${tag.kind}`">{{ tag.label }}</span>
            </span>
          </span>
          <span class="timeline__where">{{ row.where }}</span>
        </li>
      </ul>
    </section>

    <!-- Off screen -->
    <section class="block container" aria-labelledby="offscreen-title">
      <h2 id="offscreen-title" class="label">Off screen</h2>
      <p class="statement">
        Travelling close to nature, hiking in the mountains, and cheering at <em>ski jumping</em> competitions with
        friends.
      </p>
      <div class="photos">
        <figure v-reveal>
          <AppImage name="about-skijumping" alt="Martyna in a pink beanie, arms up and one leg kicked out, in front of the Holmenkollen ski jump in Oslo" />
          <figcaption>Volunteering at a ski jumping competition in Oslo</figcaption>
        </figure>
        <figure v-reveal>
          <AppImage name="about-hiking" alt="Martyna with trekking poles on a mountain ridge, looking at jagged rocky peaks" />
          <figcaption>Somewhere in the mountains</figcaption>
        </figure>
      </div>
    </section>

    <!-- Let's talk -->
    <section class="talk container" aria-labelledby="talk-title">
      <p class="eyebrow-line">Now you know me better</p>
      <h2 id="talk-title" class="talk__title">
        <NuxtLink to="/contact">Let’s talk <em>→</em></NuxtLink>
      </h2>
    </section>
  </div>
</template>

<style scoped>
.about {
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
  overflow-x: clip;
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
  align-items: flex-end;
  gap: clamp(2.5rem, 5vw, 3.5rem);
  padding-block: clamp(4.5rem, 10vw, 7.5rem) clamp(3.5rem, 7vw, 5rem);
}

.intro__text {
  flex: 1 1 32rem;
  min-width: 0;
}

.intro__title {
  margin: 0 0 2rem;
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(3.25rem, 1.5rem + 6.5vw, 8rem);
  line-height: 0.95;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.intro__title em {
  color: var(--pink-text);
}

.intro__lead {
  max-width: 35rem;
  margin: 0;
  font-family: var(--serif);
  font-size: clamp(1.5rem, 1.2rem + 1vw, 1.75rem);
  line-height: 1.35;
}

/* ---------- Blocks ---------- */
.block {
  padding-block: clamp(3rem, 6vw, 4rem);
  border-top: 1px solid var(--rule);
}

.block--strong {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 21rem), 1fr));
  gap: 2rem clamp(2rem, 5vw, 4rem);
  border-top-color: var(--ink);
}

.label {
  margin: 0 0 1.25rem;
  font-family: Inter, sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.prose {
  display: grid;
  gap: 1rem;
  max-width: 38rem;
}

.prose p {
  margin: 0;
  font-size: 1rem;
  line-height: 1.65;
  color: var(--ink-soft);
}

.skills {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  gap: 1rem;
  align-content: start;
}

.skill {
  padding: 1.75rem;
  border-radius: 1.25rem;
}

.skill--design { --tint: var(--pink-tint); --text: var(--pink-text); --dot: var(--pink); }
.skill--code { --tint: var(--blue-tint); --text: var(--blue-text); --dot: var(--blue); }

.skill {
  background: var(--tint);
}

.skill__title {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin: 0 0 1rem;
  font-family: Inter, sans-serif;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text);
}

.skill__dot {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background: var(--dot);
}

.skill__list {
  display: grid;
  gap: 0.625rem;
  margin: 0;
  padding: 0;
  font-size: 1rem;
  color: var(--ink-soft);
}

/* ---------- Experience ---------- */
.timeline {
  margin: 0;
  padding: 0;
  border-bottom: 1px solid var(--rule);
}

.timeline__row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.5rem 2rem;
  padding-block: 1.375rem;
  border-top: 1px solid var(--rule);
}

.timeline__when {
  width: 10rem;
  font-size: 0.9375rem;
  color: var(--muted);
}

/* Role name with its design/code tags right next to it */
.timeline__role {
  flex: 1 1 18rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
}

.timeline__what {
  font-family: var(--serif);
  font-size: clamp(1.5rem, 1.3rem + 0.6vw, 1.75rem);
  line-height: 1.2;
}

.timeline__tags {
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

.timeline__where {
  font-size: 0.9375rem;
  color: var(--ink-soft);
}

/* ---------- Off screen ---------- */
.statement {
  max-width: 47.5rem;
  margin: 0 0 2rem;
  font-family: var(--serif);
  font-size: clamp(1.625rem, 1.3rem + 1.1vw, 2rem);
  line-height: 1.3;
}

.statement em {
  color: var(--blue-text);
}

.photos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18.75rem), 1fr));
  gap: 1.5rem;
}

.photos figure {
  margin: 0;
}

.photos img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 1.25rem;
}

.photos figcaption {
  margin-top: 0.625rem;
  font-size: 0.875rem;
  color: var(--muted);
}

/* ---------- Let's talk ---------- */
.talk {
  padding-block: clamp(3.5rem, 7vw, 5rem) clamp(4rem, 9vw, 6rem);
  border-top: 1px solid var(--rule);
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

.talk__title a:focus-visible {
  outline: 2px solid var(--blue-text);
  outline-offset: 4px;
}
</style>
