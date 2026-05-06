document.addEventListener('DOMContentLoaded', function () {
  const startButton = document.querySelector('#start')
  const stopButton = document.querySelector('#stop')
  const speedElement = document.querySelector('#speed')

  let watchID = null
  let currentRideId = null
  let stopped = false
  let wakeLock = null

  const options = {
    enableHighAccuracy: true,
    maximumAge: 0,
  }

  startButton.addEventListener('click', async () => {
    if (watchID) return

    stopped = false
    currentRideId = createNewRide()
    watchID = navigator.geolocation.watchPosition(handlerSuccess, handlerError, options)

    if (navigator.wakeLock && typeof navigator.wakeLock.request === 'function') {
      wakeLock = await navigator.wakeLock.request('screen').catch(() => null)
    }

    startButton.classList.add('d-none')
    stopButton.classList.remove('d-none')
  })

  stopButton.addEventListener('click', () => {
    if (!watchID) return
    stopped = true
    navigator.geolocation.clearWatch(watchID)
    watchID = null
    updateStopTime(currentRideId)
    currentRideId = null

    if (wakeLock) {
      wakeLock.release().catch(() => {})
      wakeLock = null
    }

    stopButton.classList.add('d-none')
    startButton.classList.remove('d-none')
    window.location.href = '../../index.html'
  })

  function handlerSuccess(position) {
    if (stopped || currentRideId == null) return
    addPosition(currentRideId, position)
    speedElement.innerText = position.coords.speed
      ? (position.coords.speed * kilometersPerHour).toFixed(1)
      : 0
  }

  function handlerError(error) {
    console.error('Geolocation error:', error.message, 'code:', error.code)
    if (error.code === 1) {
      speedElement.innerText = 'GPS error'
    }
  }
})
