<script setup lang="ts">
import { contact } from '~/data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer__inner container">
      <p>© {{ year }} Martyna Grądzka</p>
      <ul role="list" class="footer__links">
        <li><a :href="contact.linkedin" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a :href="contact.github" target="_blank" rel="noopener">GitHub</a></li>
        <li><a :href="`mailto:${contact.email}`">Mail</a></li>
      </ul>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #f7f5f2;
  color: #5f5a54;
  font-family: Inter, system-ui, sans-serif;
  font-size: 0.875rem;
}

.footer__inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 2rem;
  padding-block: 1.75rem 2.25rem;
  border-top: 1px solid #1a1a1a;
}

.footer p {
  margin: 0;
}

.footer__links {
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer a {
  color: #1a1a1a;
  text-decoration: none;
  text-underline-offset: 0.3em;
}

.footer a:hover {
  color: var(--pink-text);
  text-decoration: underline;
}
</style>
