<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import type { PDFDocumentProxy } from 'pdfjs-dist'
import { profile } from '@/data/portfolio'
import AppIcon from '@/components/ui/AppIcon.vue'

const stage = ref<HTMLDivElement | null>(null)
const canvases = ref<HTMLCanvasElement[]>([])
const pageCount = ref(0)
const loading = ref(true)
const failed = ref(false)

let pdf: PDFDocumentProxy | null = null
let lastWidth = 0
let renderToken = 0
let observer: ResizeObserver | null = null
let timer: number | undefined

function setCanvas(el: unknown, i: number) {
  if (el) canvases.value[i] = el as HTMLCanvasElement
}

async function renderAll() {
  if (!pdf || !stage.value) return
  const width = stage.value.clientWidth
  if (!width) return
  lastWidth = width
  const token = ++renderToken
  const dpr = Math.min(window.devicePixelRatio || 1, 2)

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    if (token !== renderToken) return // a newer render started

    const base = page.getViewport({ scale: 1 })
    const scale = width / base.width
    const viewport = page.getViewport({ scale: scale * dpr })

    const canvas = canvases.value[i - 1]
    if (!canvas) continue
    const ctx = canvas.getContext('2d')
    if (!ctx) continue

    canvas.width = Math.floor(viewport.width)
    canvas.height = Math.floor(viewport.height)
    canvas.style.width = `${width}px`
    canvas.style.height = `${Math.floor(viewport.height / dpr)}px`

    await page.render({ canvasContext: ctx, canvas, viewport }).promise
  }
}

onMounted(async () => {
  try {
    const pdfjs = await import('pdfjs-dist')
    const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url')
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default

    pdf = await pdfjs.getDocument(profile.cv.url).promise
    pageCount.value = pdf.numPages
    loading.value = false
    await nextTick()
    await renderAll()

    observer = new ResizeObserver(() => {
      if (!stage.value || stage.value.clientWidth === lastWidth) return
      window.clearTimeout(timer)
      timer = window.setTimeout(renderAll, 150)
    })
    if (stage.value) observer.observe(stage.value)
  } catch (e) {
    console.error(e)
    loading.value = false
    failed.value = true
  }
})

onBeforeUnmount(() => {
  renderToken++
  window.clearTimeout(timer)
  observer?.disconnect()
  pdf?.destroy()
})
</script>

<template>
  <main class="cv-page">
    <div class="wrap cv-wrap">
      <header class="bar">
        <RouterLink class="btn" to="/" aria-label="Retour a l'accueil">
          <AppIcon name="arrow-left" :size="16" />
          <span>Retour a l'accueil</span>
        </RouterLink>

        <a
          class="btn"
          :href="profile.cv.url"
          :download="profile.cv.label"
          aria-label="Telecharger le CV"
        >
          <AppIcon name="download" :size="16" />
          <span>Telecharger</span>
        </a>
      </header>

      <div ref="stage" class="stage" role="region" aria-label="CV">
        <p v-if="loading" class="state">Chargement…</p>
        <p v-else-if="failed" class="state">
          Impossible d'afficher le CV.
          <a :href="profile.cv.url" target="_blank" rel="noopener">Ouvrir le PDF</a>
        </p>

        <canvas
          v-for="n in pageCount"
          :key="n"
          :ref="(el) => setCanvas(el, n - 1)"
          class="page"
        />
      </div>
    </div>
  </main>
</template>

<style scoped>
.cv-page {
  min-height: 100dvh;
  padding: 1.4rem 0 2rem;
}

.cv-wrap {
  display: grid;
  gap: 1rem;
  max-width: 900px;
  margin-inline: auto;
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 0.85rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--fg);
  font-size: 13px;
  text-decoration: none;
}

.btn:hover {
  border-color: var(--muted);
}

.stage {
  display: grid;
  gap: 1rem;
  width: 100%;
}

.page {
  display: block;
  max-width: 100%;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #fff;
  box-shadow: var(--shadow);
}

.state {
  padding: 2rem 0;
  text-align: center;
  color: var(--muted);
  font-size: 14px;
}

@media (max-width: 700px) {
  .cv-page {
    padding-top: 1rem;
  }
  .page {
    border-radius: 10px;
  }
}
</style>