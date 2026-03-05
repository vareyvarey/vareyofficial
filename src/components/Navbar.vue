<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useLang } from '../composables/useLang'
import { messages } from '../i18n'

const { lang, toggle } = useLang()
const t = computed(() => messages[lang.value])

const scrolled = ref(false)
const mobileOpen = ref(false)

const navLinks = computed(() => [
  { label: t.value.nav.about, href: '#about' },
  { label: t.value.nav.experience, href: '#experience' },
  { label: t.value.nav.education, href: '#education' },
  { label: t.value.nav.skills, href: '#skills' },
  { label: t.value.nav.hobbies, href: '#hobbies' },
  { label: t.value.nav.contact, href: '#contact' },
])

function handleScroll() {
  scrolled.value = window.scrollY > 50
}

function scrollTo(href: string) {
  mobileOpen.value = false
  const el = document.querySelector(href)
  el?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <nav :class="['navbar', { scrolled }]">
    <div class="navbar-inner container">
      <a class="logo" href="#" @click.prevent="scrollTo('#hero')">
        <span class="logo-icon">V</span>
        <span class="logo-text">Varey</span>
      </a>
      <button class="mobile-toggle" @click="mobileOpen = !mobileOpen" :aria-label="mobileOpen ? '关闭菜单' : '打开菜单'">
        <span :class="['bar', { open: mobileOpen }]"></span>
      </button>
      <ul :class="['nav-links', { open: mobileOpen }]">
        <li v-for="link in navLinks" :key="link.href">
          <a :href="link.href" @click.prevent="scrollTo(link.href)">{{ link.label }}</a>
        </li>
        <li>
          <button class="lang-toggle" @click="toggle" :title="lang === 'zh' ? 'Switch to English' : '切换为中文'">
            <span class="lang-icon">🌐</span>
            <span class="lang-label">{{ lang === 'zh' ? 'EN' : '中' }}</span>
          </button>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 20px 0;
  transition: all var(--transition);
}

.navbar.scrolled {
  padding: 12px 0;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: var(--shadow-sm);
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.logo-icon {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--color-accent), var(--color-accent-light));
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 0.05em;
}

.logo-text {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-text-dark);
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 4px;
  align-items: center;
}

.nav-links a {
  display: block;
  padding: 8px 14px;
  color: var(--color-text);
  font-size: 0.9rem;
  font-weight: 500;
  border-radius: var(--radius-sm);
  transition: all var(--transition);
}

.nav-links a:hover {
  color: var(--color-accent);
  background: var(--color-accent-glow);
}

.lang-toggle {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 7px 14px;
  background: var(--color-bg-alt);
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-text);
  cursor: pointer;
  transition: all var(--transition);
  font-family: var(--font-sans);
  margin-left: 6px;
}

.lang-toggle:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
  background: var(--color-accent-glow);
}

.lang-icon {
  font-size: 0.9rem;
  line-height: 1;
}

.lang-label {
  letter-spacing: 0.03em;
}

.mobile-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  width: 32px;
  height: 32px;
  position: relative;
}

.bar,
.bar::before,
.bar::after {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--color-text-dark);
  border-radius: 2px;
  transition: all var(--transition);
  position: absolute;
  left: 5px;
}

.bar { top: 15px; }
.bar::before { content: ''; top: -7px; }
.bar::after { content: ''; top: 7px; }

.bar.open { background: transparent; }
.bar.open::before { top: 0; transform: rotate(45deg); }
.bar.open::after { top: 0; transform: rotate(-45deg); }

@media (max-width: 768px) {
  .mobile-toggle {
    display: block;
  }

  .nav-links {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(12px);
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    opacity: 0;
    pointer-events: none;
    transition: opacity var(--transition);
  }

  .nav-links.open {
    opacity: 1;
    pointer-events: all;
  }

  .nav-links a {
    font-size: 1.2rem;
    padding: 12px 24px;
  }

  .lang-toggle {
    margin-left: 0;
    margin-top: 8px;
    padding: 10px 24px;
    font-size: 1rem;
  }
}
</style>
