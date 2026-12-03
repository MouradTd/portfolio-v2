<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import BackgroundGlow from '@/components/layout/BackgroundGlow.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import WorkSection from '@/components/sections/WorkSection.vue'
import ExperienceSection from '@/components/sections/ExperienceSection.vue'
import OtherProjectsSection from '@/components/sections/OtherProjectsSection.vue'
import SkillsSection from '@/components/sections/SkillsSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
</script>

<template>
  <AppHeader />
  <main id="top">
    <BackgroundGlow />
    <HeroSection />
    <WorkSection />
    <ExperienceSection />
    <OtherProjectsSection />
    <SkillsSection />
    <ContactSection />
  </main>
  <AppFooter />
</template>

<style scoped>
main {
  position: relative;
  isolation: isolate;
}
</style>