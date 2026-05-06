const RIDE_KEY_PREFIX = 'ride:'

function rideKey(id) {
  return `${RIDE_KEY_PREFIX}${id}`
}

function createNewRide() {
  const rideID = Date.now()
  const rideRecord = {
    data: [],
    startTime: rideID,
    stopTime: null,
  }
  saveRideRecord(rideID, rideRecord)

  return rideID
}

function addPosition(rideID, position) {
  const rideRecord = getRideRecord(rideID)
  const newData = {
    accuracy: position.coords.accuracy,
    altitude: position.coords.altitude,
    altitudeAccuracy: position.coords.altitudeAccuracy,
    heading: position.coords.heading,
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
    speed: position.coords.speed,
    timestamp: position.timestamp,
  }
  rideRecord.data.push(newData)
  saveRideRecord(rideID, rideRecord)
}

function getAllRidesRecords() {
  const records = []
  for (const [key, value] of Object.entries(localStorage)) {
    if (!key.startsWith(RIDE_KEY_PREFIX)) continue
    try {
      const ride = JSON.parse(value)
      const id = key.slice(RIDE_KEY_PREFIX.length)
      records.push({ id, ride })
    } catch (error) {
      console.error(`Failed to parse ride record for key "${key}":`, error)
    }
  }
  return records
}

function getRideRecord(rideId) {
  try {
    return JSON.parse(localStorage.getItem(rideKey(rideId)))
  } catch (error) {
    console.error(`Failed to parse ride record for id "${rideId}":`, error)
    return null
  }
}

function saveRideRecord(rideId, rideRecord) {
  try {
    localStorage.setItem(rideKey(rideId), JSON.stringify(rideRecord))
  } catch (error) {
    if (error && error.name === 'QuotaExceededError') {
      console.error(
        `Storage quota exceeded while saving ride "${rideId}". Free up space or remove old rides.`,
        error
      )
    } else {
      console.error(`Failed to save ride record for id "${rideId}":`, error)
    }
  }
}

function deleteRideRecord(rideId) {
  localStorage.removeItem(rideKey(rideId))
}

function updateStopTime(rideId) {
  const rideRecord = getRideRecord(rideId)
  if (!rideRecord) return
  rideRecord.stopTime = Date.now()
  saveRideRecord(rideId, rideRecord)
}
