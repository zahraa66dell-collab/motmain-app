import { LocationData } from '../types/prayer';
import { POPULAR_CITIES } from './prayerCalculations';

/**
 * Calculates distance between two coordinates in km (Haversine formula)
 */
function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of earth in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Finds the nearest known city from a given lat/lon
 */
export function findNearestKnownCity(latitude: number, longitude: number): LocationData {
  let nearestCity = POPULAR_CITIES[0];
  let minDistance = Infinity;

  for (const city of POPULAR_CITIES) {
    const dist = getDistanceFromLatLonInKm(latitude, longitude, city.latitude, city.longitude);
    if (dist < minDistance) {
      minDistance = dist;
      nearestCity = city;
    }
  }

  return nearestCity;
}

export type GPSStatus = 'idle' | 'locating' | 'success' | 'error' | 'denied';

export interface GPSResult {
  location: LocationData;
  accuracyMeters?: number;
  source: 'gps' | 'manual' | 'default';
}

/**
 * Requests current GPS coordinates from the browser Geolocation API
 */
export async function getCurrentGPSLocation(): Promise<LocationData> {
  return new Promise((resolve, reject) => {
    if (!('geolocation' in navigator)) {
      reject(new Error('خدمة تحديد الموقع الجغرافي GPS غير مدعومة في هذا المتصفح'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = Number(position.coords.latitude.toFixed(4));
        const longitude = Number(position.coords.longitude.toFixed(4));
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

        // Attempt reverse geocoding via public OpenStreetMap API with short timeout
        let cityName = '';
        let countryName = '';

        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 3500);

          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&accept-language=ar`,
            { signal: controller.signal, headers: { 'User-Agent': 'MotmaenPrayerApp/2.0' } }
          );
          clearTimeout(timeoutId);

          if (res.ok) {
            const data = await res.json();
            const addr = data.address || {};
            cityName = addr.city || addr.town || addr.municipality || addr.state_district || addr.state || '';
            countryName = addr.country || '';
          }
        } catch {
          // Fallback to nearest city if reverse geocoding fails or is slow
        }

        if (!cityName) {
          const nearest = findNearestKnownCity(latitude, longitude);
          cityName = `إحداثيات GPS (${nearest.city})`;
          countryName = nearest.country;
        }

        const locData: LocationData = {
          city: cityName,
          country: countryName,
          latitude,
          longitude,
          timezone,
          isCustom: true
        };

        resolve(locData);
      },
      (error) => {
        let msg = 'تعذر الحصول على إحداثيات GPS';
        let isDenied = false;
        if (error.code === error.PERMISSION_DENIED) {
          msg = 'تم رفض إذن الوصول إلى موقع GPS من المتصفح';
          isDenied = true;
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          msg = 'إشارة GPS غير متوفرة حالياً';
        } else if (error.code === error.TIMEOUT) {
          msg = 'انتهت مهلة انتظار استجابة GPS';
        }
        const err: any = new Error(msg);
        err.code = error.code;
        err.isDenied = isDenied;
        reject(err);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  });
}
