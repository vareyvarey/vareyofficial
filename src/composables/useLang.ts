import { ref, readonly } from 'vue'

type Lang = 'zh' | 'en'

const lang = ref<Lang>('zh')

export function useLang() {
  function toggle() {
    lang.value = lang.value === 'zh' ? 'en' : 'zh'
  }

  function setLang(l: Lang) {
    lang.value = l
  }

  return {
    lang: readonly(lang),
    toggle,
    setLang,
  }
}
