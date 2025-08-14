let CURRENT_SPEED_ITEM = null
let VIDEO = null
let currentPlaybackRate = 1

const MIN_SPEED = 0.25
const MAX_SPEED = 16

const handleSpeedChange = e => {
  if (!(e.shiftKey && (e.code === 'Period' || e.code === 'Comma'))) return

  if (e.code === 'Period' && currentPlaybackRate < MAX_SPEED) {
    currentPlaybackRate += 0.25
  }

  if (e.code === 'Comma' && currentPlaybackRate > MIN_SPEED) {
    currentPlaybackRate -= 0.25
  }

  VIDEO.playbackRate = currentPlaybackRate
  CURRENT_SPEED_ITEM.textContent = `${currentPlaybackRate}x`
}

const init = () => {
  CURRENT_SPEED_ITEM = document.querySelector('.ytp-bezel-text')
  VIDEO = document.querySelector('.video-stream.html5-main-video')
  currentPlaybackRate = VIDEO?.playbackRate || 1

  if (VIDEO && CURRENT_SPEED_ITEM) {
    document.addEventListener('keydown', handleSpeedChange)
  }
}

init()

chrome.runtime.onMessage.addListener(request => {
  if (request.message === 'url-changed') {
    document.removeEventListener('keydown', handleSpeedChange)
    setTimeout(init, 250)
  }
})
