<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { profile, sections, shortcuts, ui } from '@/data/portfolio'
import AppIcon from '@/components/ui/AppIcon.vue'
import SectionHead from '@/components/ui/SectionHead.vue'
import KeyCaps from '@/components/ui/KeyCaps.vue'

function copyText(value?: string): void {
  if (!value) return
  void navigator.clipboard.writeText(value)
}
</script>

<template>
  <section :id="sections.contact.id" class="block contact-section">
    <div class="wrap contact">
      <div>
        <SectionHead :section="sections.contact" class="head" />

        <div class="channel">
          <p class="channel-label">Plutôt par e-mail ?</p>
          <div v-if="profile.email" class="channel-value-row">
            <a class="channel-value" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
            <button
              class="copy-btn"
              type="button"
              aria-label="Copier l'adresse e-mail"
              @click="copyText(profile.email)"
            >
              <AppIcon name="copy" :size="18" />
            </button>
          </div>
        </div>

        <div class="channel">
          <p class="channel-label">Plutôt de vive voix ?</p>
          <div v-if="profile.phoneNumber" class="channel-value-row">
            <a class="channel-value" :href="`tel:${profile.phoneNumber}`">{{ profile.phoneNumber }}</a>
            <button
              class="copy-btn"
              type="button"
              aria-label="Copier le numero de telephone"
              @click="copyText(profile.phoneNumber)"
            >
              <AppIcon name="copy" :size="18" />
            </button>
          </div>
        </div>
      </div>

      <div>
        <RouterLink class="cv" to="/cv">
          <span class="cv-ico">PDF</span>
          <span class="cv-meta">
            <b>{{ profile.cv.filename }}</b>
            <small>{{ profile.cv.label }}</small>
          </span>
          <span class="cv-act">{{ ui.download }}</span>
        </RouterLink>
        <div class="hint mono">{{ ui.shortcut }} <KeyCaps :keys="[shortcuts.cv]" /></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  position: relative;
  isolation: isolate;
  overflow: hidden;
}

.contact-section::before {
  content: '';
  position: absolute;
  right: -10%;
  bottom: -30%;
  width: 70%;
  height: 130%;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--accent) 16%, transparent), transparent);
}

.contact {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 3rem;
}

.head {
  margin-bottom: 1.4rem;
}

.channel + .channel {
  margin-top: 2rem;
}

.channel-label {
  margin: 0;
  font-size: 15px;
  color: var(--muted);
}

.channel-value-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 0.9rem;
}

.channel-value {
  flex: 1;
  font-size: 21px;
  line-height: 1.14;
  letter-spacing: -0.02em;
  font-weight: 600;
  color: var(--fg);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.18em;
  text-decoration-color: color-mix(in srgb, var(--fg) 28%, transparent);
  overflow-wrap: anywhere;
}

.copy-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  flex: none;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
}

.copy-btn:hover {
  color: var(--fg);
}

.cv {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.4rem;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  text-decoration: none;
  box-shadow: var(--shadow);
  transition: border-color 0.15s, transform 0.15s;
}

.cv:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.cv-ico {
  display: grid;
  place-items: center;
  flex: none;
  width: 48px;
  height: 60px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: var(--chip);
  font-family: var(--mono);
  font-size: 11px;
  font-weight: 500;
  color: var(--accent);
}

.cv-meta {
  display: grid;
  gap: 0.1rem;
  min-width: 0;
  flex: 1;
}

.cv-meta b {
  font-weight: 600;
  overflow-wrap: anywhere;
}

.cv-meta small {
  color: var(--muted);
  font-size: 13px;
}

.cv-act {
  flex: none;
  font-size: 14px;
  font-weight: 500;
  color: var(--accent);
}

.hint {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

@media (max-width: 860px) {
  .contact {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.6rem;
  }

  .channel-value {
    font-size: 20px;
  }
}

@media (max-width: 520px) {
  .cv {
    flex-wrap: wrap;
  }
}
</style>
