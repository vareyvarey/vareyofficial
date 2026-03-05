<script setup lang="ts">
import { computed } from 'vue'
import { useLang } from '../composables/useLang'
import { messages } from '../i18n'

const { lang } = useLang()
const t = computed(() => messages[lang.value].about)
</script>

<template>
  <section id="about" class="section about">
    <div class="container">
      <h2 class="section-title">{{ t.title }}</h2>
      <p class="section-subtitle">{{ t.subtitle }}</p>

      <div class="about-body">
        <div class="about-text">
          <p v-for="(para, i) in t.paragraphs" :key="i">{{ para }}</p>
        </div>

        <div class="about-highlights">
          <div class="highlight-card" v-for="item in t.highlights" :key="item.title">
            <span class="highlight-icon">{{ item.icon }}</span>
            <div>
              <h3 class="highlight-title">{{ item.title }}</h3>
              <p class="highlight-desc">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background: var(--color-bg-alt);
}

.about-body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: start;
}

.about-text p {
  margin-bottom: 16px;
  font-size: 1rem;
  line-height: 1.85;
  color: var(--color-text);
}

.about-text p:last-child {
  margin-bottom: 0;
}

.about-highlights {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.highlight-card {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px;
  background: var(--color-bg);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  transition: all var(--transition);
}

.highlight-card:hover {
  border-color: var(--color-accent-light);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.highlight-icon {
  font-size: 1.6rem;
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-accent-glow);
  border-radius: var(--radius-sm);
}

.highlight-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--color-text-dark);
  margin-bottom: 4px;
}

.highlight-desc {
  font-size: 0.85rem;
  color: var(--color-text-light);
  line-height: 1.6;
}

@media (max-width: 768px) {
  .about-body {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}
</style>
