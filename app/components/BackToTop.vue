<script setup lang="ts">
const visible = ref(false)

const onScroll = () => (visible.value = window.scrollY > 800)
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

const scrollToTop = () => {
  window.scrollTo({ top: 0 })
  document.getElementById('main')?.focus({ preventScroll: true })
}
</script>

<template>
  <Transition name="fade">
    <button v-if="visible" type="button" class="to-top" @click="scrollToTop">
      <Icon name="ph:arrow-up" size="1.25rem" aria-hidden="true" />
      <span class="visually-hidden">Back to top</span>
    </button>
  </Transition>
</template>

<style scoped>
.to-top {
  position: fixed;
  right: clamp(1rem, 3vw, 2.5rem);
  bottom: clamp(1rem, 3vw, 2.5rem);
  z-index: 90;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border: 0;
  border-radius: 50%;
  background: #1a1a1a;
  color: #fff;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

/* Same as the dark pill buttons: ink, pink on hover, the arrow nudges up */
.to-top :deep(svg) {
  transition: transform 0.2s ease;
}

.to-top:hover {
  background: var(--pink-text);
}

.to-top:hover :deep(svg) {
  transform: translateY(-3px);
}

.to-top:focus-visible {
  outline: 2px solid var(--blue-text);
  outline-offset: 3px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
