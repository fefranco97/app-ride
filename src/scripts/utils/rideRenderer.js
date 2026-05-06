async function createRideStatsElement(ride) {
  const dataElement = document.createElement('div')
  dataElement.className = 'd-flex flex-column flex-fill'

  const startPosition = ride.data && ride.data[0]

  if (!startPosition) {
    const placeholder = document.createElement('div')
    placeholder.innerText = 'Incomplete ride'
    placeholder.className = 'text-secondary'
    dataElement.appendChild(placeholder)

    const startDateDiv = document.createElement('div')
    startDateDiv.innerText = getStartDate(ride.startTime)
    startDateDiv.className = 'text-secondary mt-2'
    dataElement.appendChild(startDateDiv)

    return dataElement
  }

  const startLocationData = await fetchLocationData(startPosition.latitude, startPosition.longitude)

  const cityDiv = document.createElement('div')
  cityDiv.innerText = `${startLocationData.city || 'Unknown City'} - ${
    startLocationData.countryCode || 'Unknown Country'
  }`
  cityDiv.className = 'text-primary mb-2'

  const maxSpeedDiv = document.createElement('div')
  maxSpeedDiv.innerText = `Max Speed: ${getMaxSpeed(ride.data)} km/h`
  maxSpeedDiv.className = 'h5'

  const durationDiv = document.createElement('div')
  durationDiv.innerText = `Total duration: ${getRideDurationInMinutes(
    ride.startTime,
    ride.stopTime
  )}`

  const distanceDiv = document.createElement('div')
  distanceDiv.innerText = `Total distance: ${getDistanceInKilometers(ride.data)} km`

  const startDateDiv = document.createElement('div')
  startDateDiv.innerText = getStartDate(ride.startTime)
  startDateDiv.className = 'text-secondary mt-2'

  dataElement.appendChild(cityDiv)
  dataElement.appendChild(maxSpeedDiv)
  dataElement.appendChild(distanceDiv)
  dataElement.appendChild(durationDiv)
  dataElement.appendChild(startDateDiv)

  return dataElement
}
