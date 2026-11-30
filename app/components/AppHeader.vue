<script setup lang="ts">
import { navigation } from '~/data/site'

const route = useRoute()
const menuOpen = ref(false)

const isActive = (to: string) => route.path.startsWith(to)

watch(
  () => route.fullPath,
  () => (menuOpen.value = false),
)

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') menuOpen.value = false
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header class="header" :class="{ 'header--open': menuOpen }">
    <div class="header__inner container">
      <NuxtLink to="/" class="logo" aria-label="Martyna Grądzka, home">
        <span class="logo__mark" aria-hidden="true">MG</span>
        <span class="logo__name">Martyna Grądzka</span>
      </NuxtLink>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="site-nav"
        @click="menuOpen = !menuOpen"
      >
        <Icon :name="menuOpen ? 'ph:x' : 'ph:list'" size="1.75rem" />
        <span class="visually-hidden">{{ menuOpen ? 'Close menu' : 'Open menu' }}</span>
      </button>

      <nav id="site-nav" class="nav" aria-label="Main">
        <ul role="list" class="nav__list">
          <li v-for="item in navigation" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="nav__link"
              :class="{ 'nav__link--active': isActive(item.to) }"
              :aria-current="isActive(item.to) ? 'page' : undefined"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
        <p class="status"><span class="status__dot" aria-hidden="true" />Open to work</p>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgb(247 245 242 / 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  font-family: Inter, system-ui, sans-serif;
}

.header__inner {
  height: var(--header-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #1a1a1a;
  text-decoration: none;
}

.logo__name {
  font-family: 'Instrument Serif', Georgia, serif;
  font-size: 1.375rem;
  line-height: 1;
}

.logo:hover .logo__name {
  color: var(--pink-text);
}

.logo__mark {
  position: relative;
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  isolation: isolate;
}

/* The filled + outlined circle motif from the original design */
.logo__mark::before,
.logo__mark::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  z-index: -1;
}

.logo__mark::before {
  inset: 0.25rem -0.15rem -0.15rem 0.25rem;
  background: var(--pink-light);
}

.logo__mark::after {
  inset: 0;
  border: 1.5px solid #1a1a1a;
}

.nav {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav__list {
  display: flex;
  gap: 2rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.nav__link {
  display: inline-block;
  padding-block: 0.5rem;
  font-size: 0.9375rem;
  color: #1a1a1a;
  text-decoration: none;
  text-decoration-color: var(--pink);
  text-decoration-thickness: 2px;
  text-underline-offset: 8px;
}

.nav__link:hover {
  color: var(--pink-text);
}

.nav__link--active {
  text-decoration-line: underline;
}

.status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0.5rem 0.875rem;
  border-radius: 999px;
  background: #e3f1f7;
  color: var(--blue-text);
  font-size: 0.8125rem;
  font-weight: 500;
  white-space: nowrap;
}

.status__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--blue-text);
}

.menu-toggle {
  display: none;
  padding: 0.5rem;
  margin-right: -0.5rem;
  background: none;
  border: 0;
  border-radius: var(--radius);
  color: #1a1a1a;
  cursor: pointer;
}

@media (max-width: 47.99rem) {
  .menu-toggle {
    display: block;
  }

  /* Full-screen menu with big serif links */
  .nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    height: calc(100dvh - var(--header-height));
    flex-direction: column;
    align-items: flex-start;
    gap: 2rem;
    padding: 2rem var(--gutter);
    background: #f7f5f2;
    visibility: hidden;
    opacity: 0;
    transform: translateY(-0.5rem);
    transition:
      opacity 0.25s ease,
      transform 0.25s ease,
      visibility 0.25s;
  }

  .header--open .nav {
    visibility: visible;
    opacity: 1;
    transform: none;
  }

  .nav__list {
    flex-direction: column;
    gap: 0.25rem;
  }

  .nav__link {
    font-family: 'Instrument Serif', Georgia, serif;
    font-size: 2.75rem;
    line-height: 1.15;
  }
}

@media (prefers-reduced-motion: reduce) {
  .nav {
    transition: none;
  }
}
</style>
