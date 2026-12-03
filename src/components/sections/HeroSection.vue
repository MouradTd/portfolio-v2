<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { profile, sections, stats, ui } from '@/data/portfolio'
import { useLocalTime } from '@/composables/useLocalTime'
import AccentText from '@/components/ui/AccentText.vue'
import AppIcon from '../ui/AppIcon.vue'

const time = useLocalTime(profile.timeZone)

const run = (item: { action: () => void }) => {
  item.action()
}
</script>

<template>
  <div class="wrap hero">
    <div class="meta mono">
      <span>{{ profile.role }}</span>
      <span>/ {{ profile.location }}</span>
      <span><i class="dot"></i>{{ ui.localTime }} {{ time }}</span>
    </div>

    <h1><AccentText :text="profile.headline" /></h1>
    <p class="lede">{{ profile.intro }}</p>

    <div class="cta">
      <a class="btn primary" :href="`#${sections.contact.id}`">{{ ui.contactCta }}</a>
      <RouterLink class="btn" to="/cv">{{ ui.cvCta }}</RouterLink>
      <a class="btn" :href="profile.github" target="_blank" rel="noopener"><AppIcon name="github" /></a>
      <a class="btn" :href="profile.linkedin" target="_blank" rel="noopener"><AppIcon name="linkedin" /></a>
    </div>

    <div class="stats">
      <div v-for="stat in stats" :key="stat.label" class="stat">
        <b>{{ stat.value }}</b>
        <span class="mono">{{ stat.label }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero {
  padding-block: 4.5rem 3.5rem;
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.4rem;
  align-items: center;
  margin-bottom: 1.6rem;
}

.dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #2f9e5b;
  margin-right: 0.45rem;
  vertical-align: 1px;
}

h1 {
  font-size: clamp(2.4rem, 6.6vw, 4.6rem);
  line-height: 1.02;
  letter-spacing: -0.04em;
  font-weight: 600;
  max-width: 15ch;
}

.lede {
  max-width: 60ch;
  margin-top: 1.6rem;
  color: var(--muted);
  font-size: 1.075rem;
}

.cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.7rem;
  margin-top: 2rem;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 3.5rem;
  border-top: 1px solid var(--line);
}

.stat {
  padding: 1.4rem 1.4rem 0 0;
}

.stat + .stat {
  padding-left: 1.4rem;
  border-left: 1px solid var(--line);
}

.stat b {
  display: block;
  font-size: clamp(2rem, 4vw, 2.8rem);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}

@media (max-width: 520px) {
  .hero {
    padding-block: 3rem 2.5rem;
  }

  .stat {
    padding-right: 0.6rem;
  }

  .stat + .stat {
    padding-left: 0.9rem;
  }
}
</style>
