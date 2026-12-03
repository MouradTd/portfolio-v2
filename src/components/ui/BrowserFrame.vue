<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ label: string; image?: string; alt: string }>()

// If the screenshot file is missing, the placeholder stays visible
const failed = ref(false)
</script>

<template>
  <div class="frame">
    <div class="top">
      <i></i><i></i><i></i>
      <span>{{ label }}</span>
    </div>
    <div class="shot">
      <div class="ph">
        <span>{{ image }}</span>
      </div>
      <img v-if="image && !failed" :src="image" :alt="alt" @error="failed = true" />
    </div>
  </div>
</template>

<style scoped>
.frame {
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: 12px;
  overflow: hidden;
  background: var(--surface);
  box-shadow: var(--shadow);
}

.top {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-bottom: 1px solid var(--line);
  background: var(--chip);
}

.top i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--line);
  display: block;
}

.top span {
  margin-left: auto;
  margin-right: auto;
  font-family: var(--mono);
  font-size: 10.5px;
  color: var(--muted);
}

.shot {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.shot img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
}

.ph {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(var(--line), var(--line)) 8% 16% / 34% 10px no-repeat,
    linear-gradient(var(--line), var(--line)) 8% 27% / 58% 10px no-repeat,
    linear-gradient(var(--line), var(--line)) 8% 38% / 46% 10px no-repeat,
    linear-gradient(var(--chip), var(--chip)) 8% 62% / 84% 26% no-repeat,
    linear-gradient(var(--chip), var(--chip)) 8% 92% / 84% 10% no-repeat;
}

.ph span {
  position: absolute;
  left: 8%;
  bottom: 10px;
  font-family: var(--mono);
  font-size: 10.5px;
  color: var(--muted);
}
</style>
