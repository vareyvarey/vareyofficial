<script setup lang="ts">
import { computed } from 'vue'
import { useLang } from '../composables/useLang'
import { messages } from '../i18n'

const { lang } = useLang()
const t = computed(() => messages[lang.value].education)
</script>

<template>
  <section id="education" class="section education">
    <div class="container">
      <h2 class="section-title">{{ t.title }}</h2>
      <p class="section-subtitle">{{ t.subtitle }}</p>

      <div class="edu-grid">
        <div class="edu-card" v-for="edu in t.items" :key="edu.degree">
          <div class="edu-header">
            <div class="edu-icon">🎓</div>
            <div class="edu-meta">
              <span class="edu-period">{{ edu.period }}</span>
              <h3 class="edu-school">{{ edu.school }}</h3>
            </div>
          </div>
          <div class="edu-body">
            <p class="edu-degree">{{ edu.degree }} · {{ edu.major }}</p>
            <p class="edu-desc">{{ edu.desc }}</p>
            <div class="edu-tags">
              <span class="tag" v-for="tag in edu.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.education {
  background: var(--color-bg);
}

.edu-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  max-width: 900px;
}

.edu-card {
  padding: 28px;
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: all var(--transition);
}

.edu-card:hover {
  border-color: var(--color-accent-light);
  box-shadow: var(--shadow-lg);
  transform: translateY(-3px);
}

.edu-header {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 16px;
}

.edu-icon {
  font-size: 1.8rem;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-accent-glow);
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.edu-period {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--color-accent);
  background: var(--color-accent-glow);
  padding: 2px 10px;
  border-radius: 100px;
  margin-bottom: 6px;
}

.edu-school {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-text-dark);
}

.edu-degree {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 8px;
}

.edu-desc {
  font-size: 0.85rem;
  color: var(--color-text-light);
  line-height: 1.7;
  margin-bottom: 14px;
}

.edu-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  font-size: 0.75rem;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 100px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  color: var(--color-text-light);
}

@media (max-width: 768px) {
  .edu-grid {
    grid-template-columns: 1fr;
  }
}
</style>
