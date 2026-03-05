<script setup lang="ts">
import { computed } from 'vue'
import { useLang } from '../composables/useLang'
import { messages } from '../i18n'

const { lang } = useLang()
const t = computed(() => messages[lang.value].experience)
</script>

<template>
  <section id="experience" class="section experience">
    <div class="container">
      <h2 class="section-title">{{ t.title }}</h2>
      <p class="section-subtitle">{{ t.subtitle }}</p>

      <div class="timeline">
        <div class="timeline-item" v-for="(exp, i) in t.items" :key="i">
          <div class="timeline-marker">
            <div class="marker-dot"></div>
            <div class="marker-line" v-if="i < t.items.length - 1"></div>
          </div>
          <div class="timeline-content">
            <span class="timeline-period">{{ exp.period }}</span>
            <h3 class="timeline-role">{{ exp.role }}</h3>
            <p class="timeline-company">{{ exp.company }}</p>
            <p class="timeline-desc">{{ exp.desc }}</p>
            <div class="timeline-tags">
              <span class="tag" v-for="tag in exp.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timeline {
  max-width: 760px;
}

.timeline-item {
  display: flex;
  gap: 24px;
}

.timeline-marker {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
  width: 20px;
}

.marker-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--color-bg-alt);
  border: 3px solid var(--color-accent);
  flex-shrink: 0;
  margin-top: 4px;
}

.timeline-item:first-child .marker-dot {
  background: var(--color-accent);
  box-shadow: 0 0 0 4px var(--color-accent-glow);
}

.marker-line {
  width: 2px;
  flex: 1;
  background: var(--color-border);
  margin: 8px 0;
}

.timeline-content {
  padding-bottom: 40px;
}

.timeline-period {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-accent);
  background: var(--color-accent-glow);
  padding: 3px 12px;
  border-radius: 100px;
  margin-bottom: 10px;
}

.timeline-role {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text-dark);
  margin-bottom: 2px;
}

.timeline-company {
  font-size: 0.95rem;
  color: var(--color-text-light);
  font-weight: 500;
  margin-bottom: 10px;
}

.timeline-desc {
  font-size: 0.92rem;
  color: var(--color-text);
  line-height: 1.75;
  margin-bottom: 12px;
}

.timeline-tags {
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
  .timeline-content {
    padding-bottom: 28px;
  }
}
</style>
