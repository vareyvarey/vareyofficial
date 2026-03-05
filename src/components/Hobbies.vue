<script setup lang="ts">
import { computed } from 'vue'
import { useLang } from '../composables/useLang'
import { messages } from '../i18n'

const { lang } = useLang()
const t = computed(() => messages[lang.value].hobbies)
</script>

<template>
  <section id="hobbies" class="section hobbies">
    <div class="container">
      <h2 class="section-title">{{ t.title }}</h2>
      <p class="section-subtitle">{{ t.subtitle }}</p>

      <div class="hobbies-grid">
        <div class="hobby-card" v-for="hobby in t.items" :key="hobby.name">
          <div class="hobby-icon" :style="{ background: hobby.color + '15' }">
            <span>{{ hobby.icon }}</span>
          </div>
          <h3 class="hobby-name">{{ hobby.name }}</h3>
          <p class="hobby-desc">{{ hobby.desc }}</p>
          <div class="hobby-accent" :style="{ background: hobby.color }"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hobbies-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.hobby-card {
  position: relative;
  padding: 28px 24px;
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition: all var(--transition);
}

.hobby-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: transparent;
}

.hobby-accent {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  opacity: 0;
  transition: opacity var(--transition);
}

.hobby-card:hover .hobby-accent {
  opacity: 1;
}

.hobby-icon {
  width: 52px;
  height: 52px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: 16px;
}

.hobby-name {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--color-text-dark);
  margin-bottom: 8px;
}

.hobby-desc {
  font-size: 0.85rem;
  color: var(--color-text-light);
  line-height: 1.7;
}

@media (max-width: 768px) {
  .hobbies-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 480px) {
  .hobbies-grid {
    grid-template-columns: 1fr;
  }
}
</style>
