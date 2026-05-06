const rideId = new URLSearchParams(window.location.search).get('id')
const ride = getRideRecord(rideId)
const rideDetailsContainer = document.querySelector('#detailsContainer')

if (ride) {
  processRideRecord(ride)
}

document.querySelector('#deleteButton').addEventListener('click', () => {
  if (!confirm('Delete this ride?')) return
  deleteRideRecord(rideId)
  window.location.href = '../../index.html'
})

async function processRideRecord(ride) {
  const rideDetailsElement = await createRideElement(ride)
  rideDetailsContainer.appendChild(rideDetailsElement)
}

async function createRideElement(ride) {
  const containerElement = document.createElement('div')
  containerElement.id = rideId
  containerElement.className = 'd-flex p-2 align-items-center justify-content-between gap-3'

  const dataElement = await createRideStatsElement(ride)

  if (ride.data && ride.data.length > 0) {
    try {
      createMapImage(ride, 'mapDetailsContainer', { controllable: true, polyline: true, marker: false })
    } catch (error) {
      console.error(`Failed to render map for ride "${rideId}":`, error)
    }
  }

  containerElement.appendChild(dataElement)

  return containerElement
}
