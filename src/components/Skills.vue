<script setup lang="ts">
import { computed } from 'vue'
import { useLang } from '../composables/useLang'
import { messages } from '../i18n'

const { lang } = useLang()
const t = computed(() => messages[lang.value].skills)
</script>

<template>
  <section id="skills" class="section skills">
    <div class="container">
      <h2 class="section-title">{{ t.title }}</h2>
      <p class="section-subtitle">{{ t.subtitle }}</p>

      <div class="skill-groups">
        <div class="skill-group" v-for="group in t.groups" :key="group.category">
          <div class="group-header">
            <span class="group-icon" :style="{ background: group.color + '18', color: group.color }">
              {{ group.icon }}
            </span>
            <h3 class="group-title">{{ group.category }}</h3>
          </div>
          <div class="tag-cloud">
            <span
              class="skill-tag"
              v-for="tag in group.tags"
              :key="tag"
              :style="{ '--tag-color': group.color }"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills {
  background: var(--color-bg-alt);
}

.skill-groups {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

/* 最后一个如果是奇数，让它占满整行 */
.skill-group:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}

.skill-group {
  padding: 28px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition: all var(--transition);
}

.skill-group:hover {
  border-color: var(--color-border);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.group-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.group-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  flex-shrink: 0;
}

.group-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-text-dark);
  letter-spacing: -0.01em;
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-tag {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  border-radius: 100px;
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--tag-color, var(--color-accent));
  background: color-mix(in srgb, var(--tag-color, var(--color-accent)) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--tag-color, var(--color-accent)) 25%, transparent);
  transition: all var(--transition);
  cursor: default;
  white-space: nowrap;
}

.skill-tag:hover {
  background: color-mix(in srgb, var(--tag-color, var(--color-accent)) 18%, transparent);
  border-color: color-mix(in srgb, var(--tag-color, var(--color-accent)) 50%, transparent);
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .skill-groups {
    grid-template-columns: 1fr;
  }

  .skill-group:last-child:nth-child(odd) {
    grid-column: auto;
  }
}
</style>
