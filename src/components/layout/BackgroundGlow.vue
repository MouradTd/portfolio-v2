<template>
  <div class="bg" aria-hidden="true"></div>
</template>

<style scoped>
/* Soft accent glows and a fading dot grid behind the hero */
.bg {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 920px;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(55% 60% at 88% 0%, color-mix(in srgb, var(--accent) 20%, transparent), transparent 70%),
    radial-gradient(38% 42% at 4% 34%, color-mix(in srgb, var(--accent) 10%, transparent), transparent 70%),
    radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--fg) 16%, transparent) 1px, transparent 0) 0 0 / 26px 26px;
  -webkit-mask-image: linear-gradient(to bottom, #000 0, #000 50%, transparent 100%);
  mask-image: linear-gradient(to bottom, #000 0, #000 50%, transparent 100%);
}
</style>
