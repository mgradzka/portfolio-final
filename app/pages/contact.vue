<script setup lang="ts">
import { contact } from '~/data/site'

useHead({ title: 'Contact' })
useSeoMeta({
  description: 'Get in touch with Martyna Grądzka by e-mail, LinkedIn, GitHub or the contact form.',
})

// Copy the e-mail address, with a short "Copied" confirmation on the button
const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined
const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(contact.email)
    copied.value = true
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => (copied.value = false), 2000)
  } catch {
    // Clipboard not available (e.g. insecure context): the address is still visible and clickable
  }
}
onBeforeUnmount(() => clearTimeout(copiedTimer))

const form = reactive({ name: '', email: '', message: '' })
const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')

// The form is prerendered into static HTML, so Netlify Forms detects it at deploy time.
// Here it is submitted with fetch, so the visitor stays on the page and sees the result.
const onSubmit = async (event: Event) => {
  status.value = 'sending'
  try {
    const body = new URLSearchParams(new FormData(event.target as HTMLFormElement) as unknown as Record<string, string>)
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    })
    if (!response.ok) throw new Error(`Form submission failed: ${response.status}`)
    status.value = 'sent'
    Object.assign(form, { name: '', email: '', message: '' })
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <div class="contact-page">
    <section class="intro container" aria-labelledby="contact-title">
      <p class="eyebrow-line">Contact</p>
      <h1 id="contact-title" class="intro__title">Let’s <em>talk</em>.</h1>
      <div class="email-row">
        <a :href="`mailto:${contact.email}`" class="email">{{ contact.email }}</a>
        <button type="button" class="copy" @click="copyEmail">
          {{ copied ? 'Copied ✓' : 'Copy' }}
        </button>
        <span class="visually-hidden" aria-live="polite">{{ copied ? 'E-mail address copied' : '' }}</span>
      </div>
    </section>

    <section class="container">
      <div class="details">
      <div class="side">
        <div class="status-card">
          <p class="status-card__title"><span class="dot" aria-hidden="true" />Open to work</p>
          <p class="status-card__text">
            Looking for a frontend developer role, a UX/UI role, or one that combines both. Based in Gdańsk, happy to work remotely or on
            site.
          </p>
        </div>

        <div>
          <h2 class="eyebrow-line">Elsewhere</h2>
          <ul role="list" class="links">
            <li>
              <a :href="contact.linkedin" target="_blank" rel="noopener">LinkedIn <span aria-hidden="true">↗</span></a>
            </li>
            <li>
              <a :href="contact.github" target="_blank" rel="noopener">GitHub <span aria-hidden="true">↗</span></a>
            </li>
          </ul>
        </div>
      </div>

      <form
        name="contact"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        class="form"
        @submit.prevent="onSubmit"
      >
        <input type="hidden" name="form-name" value="contact" />
        <p class="visually-hidden" aria-hidden="true">
          <label>Don’t fill this out: <input name="bot-field" tabindex="-1" autocomplete="off" /></label>
        </p>

        <h2 class="form__title">Or write a message</h2>

        <div class="form__row">
          <div class="field">
            <label for="name">Name</label>
            <input id="name" v-model="form.name" name="name" type="text" autocomplete="name" required />
          </div>
          <div class="field">
            <label for="email">Email</label>
            <input id="email" v-model="form.email" name="email" type="email" autocomplete="email" required />
          </div>
        </div>

        <div class="field">
          <label for="message">Message</label>
          <textarea id="message" v-model="form.message" name="message" rows="6" required />
        </div>

        <div class="form__footer">
          <button type="submit" class="send" :disabled="status === 'sending'">
            {{ status === 'sending' ? 'Sending…' : 'Send message' }}
          </button>
        </div>

        <p v-if="status === 'sent'" class="form-status form-status--success" role="status">
          <Icon name="ph:check-circle" size="1.25rem" aria-hidden="true" />
          Thank you! Your message has been sent. I will get back to you soon.
        </p>
        <p v-else-if="status === 'error'" class="form-status form-status--error" role="alert">
          <Icon name="ph:warning-circle" size="1.25rem" aria-hidden="true" />
          <span>
            Something went wrong. Please try again or write to me directly at
            <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>.
          </span>
        </p>
      </form>
      </div>
    </section>
  </div>
</template>

<style scoped>
.contact-page {
  --paper: #f7f5f2;
  --ink: #1a1a1a;
  --ink-soft: #3d3a36;
  --muted: #5f5a54;
  --rule: #ddd8d0;
  --field-border: #cfc8bd;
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
  padding-block: clamp(4.5rem, 10vw, 7.5rem) clamp(3.5rem, 7vw, 4.5rem);
}

.intro__title {
  margin: 0 0 2.5rem;
  font-family: var(--serif);
  font-weight: 400;
  font-size: clamp(3.5rem, 1.5rem + 7vw, 8rem);
  line-height: 0.95;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.intro__title em {
  color: var(--pink-text);
}

.email-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

.email {
  font-family: var(--serif);
  font-size: clamp(1.75rem, 1.2rem + 2vw, 3rem);
  color: var(--ink);
  overflow-wrap: anywhere;
  text-decoration-color: var(--pink);
  text-decoration-thickness: 2px;
  text-underline-offset: 10px;
}

.email:hover {
  color: var(--pink-text);
}

.copy {
  min-height: 44px;
  padding: 0 1.125rem;
  border: 1px solid var(--ink);
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  font: 500 0.875rem Inter, sans-serif;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.copy:hover {
  background: var(--ink);
  color: #fff;
}

/* ---------- Details ---------- */
.details {
  display: flex;
  flex-wrap: wrap;
  gap: 3.5rem;
  padding-block: 4rem clamp(4rem, 9vw, 6rem);
  border-top: 1px solid var(--ink);
}

.side {
  flex: 1 1 20rem;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.status-card {
  padding: 1.5rem;
  border-radius: 20px;
  background: #e3f1f7;
}

.status-card__title {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin: 0 0 0.5rem;
  font-weight: 600;
  color: var(--blue-text);
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--blue-text);
}

.status-card__text {
  margin: 0;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--ink-soft);
}

.links {
  margin: 0;
  padding: 0;
  list-style: none;
  border-bottom: 1px solid var(--rule);
}

.links a {
  display: flex;
  justify-content: space-between;
  padding: 1rem 0;
  border-top: 1px solid var(--rule);
  font-family: var(--serif);
  font-size: 1.625rem;
  color: var(--ink);
  text-decoration: none;
}

.links a:hover {
  color: var(--pink-text);
}

/* ---------- Form ---------- */
.form {
  flex: 1.4 1 28rem;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding: clamp(1.5rem, 4vw, 2.25rem);
  border-radius: 24px;
  background: #fff;
}

.form__title {
  margin: 0;
  font-family: var(--serif);
  font-weight: 400;
  font-size: 1.875rem;
  color: var(--ink);
}

.form__row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ink);
}

.field input,
.field textarea {
  width: 100%;
  min-height: 48px;
  padding: 0.75rem 0.875rem;
  border: 1px solid var(--field-border);
  border-radius: 12px;
  background: var(--paper);
  color: var(--ink);
  font: inherit;
  transition: border-color 0.2s, background-color 0.2s, box-shadow 0.2s;
}

.field textarea {
  resize: vertical;
}

.field input:hover,
.field textarea:hover {
  border-color: var(--muted);
}

.field input:focus,
.field textarea:focus {
  outline: none;
  border-color: var(--blue-text);
  background: #fff;
  box-shadow: 0 0 0 3px var(--blue-light);
}

.form__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.form__note {
  font-size: 0.875rem;
  color: var(--muted);
}

.send {
  min-height: 48px;
  padding: 0 1.75rem;
  border: none;
  border-radius: 999px;
  background: var(--pink-text);
  color: #fff;
  font: 600 0.9375rem Inter, sans-serif;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.send:hover {
  background: var(--ink);
  color: #fff;
}

.send:disabled {
  opacity: 0.6;
  cursor: wait;
}

.copy:focus-visible,
.send:focus-visible {
  outline: 2px solid var(--blue-text);
  outline-offset: 3px;
}

.form-status {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  margin: 0;
  padding: 0.9rem 1rem;
  border-radius: 12px;
  font-weight: 500;
}

.form-status svg {
  flex: none;
  margin-top: 0.15rem;
}

.form-status--success {
  background: #e3f3ea;
  color: #1f6b43;
}

.form-status--error {
  background: #f6e1e9;
  color: var(--pink-text);
}

.form-status a {
  color: inherit;
}
</style>
