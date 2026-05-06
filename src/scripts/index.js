const rideListContainer = document.querySelector('#rideList')
const rideRecords = getAllRidesRecords()

processRideRecords(rideRecords)

async function processRideRecords(rideRecords) {
  const elements = await Promise.all(
    rideRecords.map(async ({ id, ride }) => {
      try {
        ride.id = id
        const rideElement = await createRideElement(ride)
        return { ride, rideElement }
      } catch (error) {
        console.error(`Failed to render ride "${id}":`, error)
        return null
      }
    })
  )

  for (const entry of elements) {
    if (!entry) continue
    const { ride, rideElement } = entry
    rideListContainer.appendChild(rideElement)
    const mapId = `map-${ride.id}`
    if (ride.data && ride.data.length > 0) {
      try {
        createMapImage(ride, mapId, { controllable: false, polyline: false, marker: true })
      } catch (error) {
        console.error(`Failed to render map for ride "${ride.id}":`, error)
      }
    }
  }
}

async function createRideElement(ride) {
  const itemElement = document.createElement('li')
  itemElement.id = ride.id
  itemElement.className =
    'd-flex p-2 align-items-center justify-content-between gap-3 m-2 border border-2 rounded shadow user-select-none'

  itemElement.addEventListener('click', () => {
    window.location.href = `src/pages/details.html?id=${ride.id}`
  })

  const mapElement = document.createElement('div')
  mapElement.classList.add('map')
  mapElement.id = `map-${ride.id}`

  const dataElement = await createRideStatsElement(ride)

  itemElement.appendChild(mapElement)
  itemElement.appendChild(dataElement)

  return itemElement
}
