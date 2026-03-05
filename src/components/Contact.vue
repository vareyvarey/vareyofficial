<script setup lang="ts">
import { computed } from 'vue'
import { useLang } from '../composables/useLang'
import { messages } from '../i18n'

const { lang } = useLang()
const t = computed(() => messages[lang.value].contact)

const contactLinks = [
  { icon: '📧', label: 'Email', value: 'Varey98@163.com', href: 'mailto:Varey98@163.com' },
  { icon: '📱', label: 'Phone', value: '156-3609-1976', href: 'tel:15636091976' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/varey', href: 'https://linkedin.com/in/varey' },
  { icon: '🐦', label: 'Twitter / X', value: '@varey_pm', href: 'https://twitter.com/varey_pm' },
]
</script>

<template>
  <section id="contact" class="section contact">
    <div class="container">
      <div class="contact-wrapper">
        <div class="contact-info">
          <h2 class="section-title">{{ t.title }}</h2>
          <p class="section-subtitle" style="margin-bottom: 32px;">
            {{ t.subtitle }}
          </p>

          <div class="contact-links">
            <a
              v-for="link in contactLinks"
              :key="link.label"
              :href="link.href"
              class="contact-link"
              target="_blank"
              rel="noopener"
            >
              <span class="link-icon">{{ link.icon }}</span>
              <div>
                <span class="link-label">{{ link.label }}</span>
                <span class="link-value">{{ link.value }}</span>
              </div>
              <span class="link-arrow">→</span>
            </a>
          </div>
        </div>

        <div class="contact-card">
          <div class="card-decoration"></div>
          <h3 class="card-title">{{ t.formTitle }}</h3>
          <form class="contact-form" @submit.prevent>
            <div class="form-group">
              <label>{{ t.nameLabel }}</label>
              <input type="text" :placeholder="t.namePlaceholder" />
            </div>
            <div class="form-group">
              <label>{{ t.emailLabel }}</label>
              <input type="email" :placeholder="t.emailPlaceholder" />
            </div>
            <div class="form-group">
              <label>{{ t.messageLabel }}</label>
              <textarea rows="4" :placeholder="t.messagePlaceholder"></textarea>
            </div>
            <button type="submit" class="submit-btn">
              {{ t.submitBtn }}
              <span class="btn-icon">→</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact {
  background: var(--color-bg-alt);
}

.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: start;
}

.contact-links {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.contact-link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  text-decoration: none;
  transition: all var(--transition);
}

.contact-link:hover {
  border-color: var(--color-accent-light);
  box-shadow: var(--shadow-md);
  transform: translateX(4px);
}

.link-icon {
  font-size: 1.4rem;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-accent-glow);
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.link-label {
  display: block;
  font-size: 0.8rem;
  color: var(--color-text-light);
  font-weight: 500;
}

.link-value {
  display: block;
  font-size: 0.92rem;
  color: var(--color-text-dark);
  font-weight: 500;
}

.link-arrow {
  margin-left: auto;
  font-size: 1.1rem;
  color: var(--color-text-light);
  transition: all var(--transition);
}

.contact-link:hover .link-arrow {
  color: var(--color-accent);
  transform: translateX(4px);
}

.contact-card {
  position: relative;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 36px;
  overflow: hidden;
}

.card-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--color-accent), var(--color-accent-light));
}

.card-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-text-dark);
  margin-bottom: 24px;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 6px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  font-family: var(--font-sans);
  color: var(--color-text-dark);
  background: var(--color-bg-alt);
  transition: all var(--transition);
  outline: none;
  resize: vertical;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-accent-glow);
}

.submit-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 28px;
  background: linear-gradient(135deg, var(--color-accent), var(--color-accent-light));
  color: #fff;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 0.92rem;
  font-weight: 600;
  font-family: var(--font-sans);
  cursor: pointer;
  transition: all var(--transition);
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 14px rgba(99, 102, 241, 0.4);
}

.btn-icon {
  transition: transform var(--transition);
}

.submit-btn:hover .btn-icon {
  transform: translateX(4px);
}

@media (max-width: 768px) {
  .contact-wrapper {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
</style>
