<script setup lang="ts">
import { profile, sectionList, ui } from '@/data/portfolio'
import { useTheme } from '@/composables/useTheme'
import AppIcon from '@/components/ui/AppIcon.vue'

defineProps<{ id: string }>()
const emit = defineEmits<{ (e: 'navigate', sectionId: string): void; (e: 'close'): void }>()

const { toggle: toggleTheme } = useTheme()
</script>

<template>
  <nav :id="id" class="menu" :aria-label="ui.mobileMenuLabel">
    <ol class="links">
      <li v-for="section in sectionList" :key="section.id">
        <a :href="`#${section.id}`" @click.prevent="emit('navigate', section.id)">
          <span class="num mono">{{ section.number }}</span>
          <span class="label">{{ section.label }}</span>
        </a>
      </li>
    </ol>

    <div class="bottom">
      <a class="btn primary cv" :href="profile.cv.url" :download="profile.cv.filename" @click="emit('close')">
        <AppIcon name="download" :size="18" />
        {{ ui.actionCv }}
      </a>

      <div class="foot">
        <div class="socials">
          <a :href="profile.github" target="_blank" rel="noopener" aria-label="GitHub">
            <AppIcon name="github" :size="22" />
          </a>
          <a :href="profile.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn">
            <AppIcon name="linkedin" :size="22" />
          </a>
        </div>
        <button class="theme" type="button" :aria-label="ui.toggleTheme" @click="toggleTheme()">
          <AppIcon name="contrast" :size="22" />
        </button>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.menu {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  top: calc(env(safe-area-inset-top, 0px) + 60px);
  z-index: 45;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  overflow-y: auto;
  background: var(--bg);
  padding-top: 0.5rem;
  padding-bottom: max(1.5rem, env(safe-area-inset-bottom, 0px));
  padding-left: max(16px, env(safe-area-inset-left, 0px));
  padding-right: max(16px, env(safe-area-inset-right, 0px));
}

.links a {
  display: flex;
  align-items: center;
  gap: 1.6rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
}

.num {
  color: var(--accent);
  font-size: 14px;
  letter-spacing: 0.02em;
}

.label {
  font-size: clamp(1.9rem, 8vw, 2.4rem);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.1;
}

.bottom {
  display: grid;
  gap: 1.5rem;
}

.cv {
  width: 100%;
  height: 52px;
  justify-content: center;
  font-size: 16px;
}

.foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 1.5rem;
  border-top: 1px solid var(--line);
}

.socials {
  display: flex;
  align-items: center;
  gap: 1.4rem;
}

.socials a,
.theme {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--fg);
  cursor: pointer;
}
</style>
