import { onMounted, onUnmounted, ref } from 'vue'

/** Live HH:MM clock for the given IANA time zone. */
export function useLocalTime(timeZone: string) {
  const time = ref('--:--')
  let timer: number | undefined

  function update(): void {
    try {
      time.value = new Intl.DateTimeFormat('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone,
      }).format(new Date())
    } catch {
      /* keep the placeholder if the time zone is not supported */
    }
  }

  onMounted(() => {
    update()
    timer = window.setInterval(update, 30000)
  })
  onUnmounted(() => window.clearInterval(timer))

  return time
}
