import { describe, it, expect, beforeAll } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const ctx = {}
beforeAll(() => {
  const code = readFileSync(resolve(__dirname, '../src/scripts/utils/dataManager.js'), 'utf8')
  // Strip the createMapImage function (depends on Leaflet's L global)
  const stripped = code.replace(/function createMapImage[\s\S]*$/m, '')
  const fn = new Function(
    `${stripped}; return { calculateDistance, getMaxSpeed, getRideDurationInMinutes, getDistanceInKilometers, getStartDate, formatDuration, radians }`
  )
  Object.assign(ctx, fn())
})

describe('haversine / calculateDistance', () => {
  it('returns 0 for the same point', () => {
    const p = { latitude: -23.5, longitude: -46.6 }
    expect(ctx.calculateDistance(p, p)).toBeCloseTo(0, 5)
  })
  it('approximates NY → LA distance (~3935 km)', () => {
    const ny = { latitude: 40.7128, longitude: -74.006 }
    const la = { latitude: 34.0522, longitude: -118.2437 }
    expect(ctx.calculateDistance(ny, la)).toBeGreaterThan(3900)
    expect(ctx.calculateDistance(ny, la)).toBeLessThan(4000)
  })
})

describe('getMaxSpeed', () => {
  it('returns 0 for empty array', () => {
    expect(parseFloat(ctx.getMaxSpeed([]))).toBe(0)
  })
  it('ignores null speeds', () => {
    const positions = [{ speed: null }, { speed: 5 }, { speed: null }, { speed: 10 }]
    expect(parseFloat(ctx.getMaxSpeed(positions))).toBeCloseTo(36.0, 1) // 10 m/s = 36 km/h
  })
})

describe('getRideDurationInMinutes', () => {
  it('formats 1h 5m 3s correctly', () => {
    const start = 0
    const stop = (1 * 3600 + 5 * 60 + 3) * 1000
    expect(ctx.getRideDurationInMinutes(start, stop)).toBe('01:05:03')
  })
  it('formats short ride', () => {
    expect(ctx.getRideDurationInMinutes(0, 65000)).toBe('00:01:05')
  })
})

describe('getDistanceInKilometers', () => {
  it('returns 0 for single point', () => {
    expect(parseFloat(ctx.getDistanceInKilometers([{ latitude: 0, longitude: 0 }]))).toBe(0)
  })
  it('returns ~111 km for 1 degree of latitude', () => {
    const positions = [
      { latitude: 0, longitude: 0 },
      { latitude: 1, longitude: 0 },
    ]
    expect(parseFloat(ctx.getDistanceInKilometers(positions))).toBeGreaterThan(110)
    expect(parseFloat(ctx.getDistanceInKilometers(positions))).toBeLessThan(112)
  })
})
