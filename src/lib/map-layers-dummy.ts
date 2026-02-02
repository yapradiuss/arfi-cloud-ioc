/**
 * Dummy data for map layers (IOC dashboard).
 * Used when NEXT_PUBLIC_USE_MAP_DUMMY_DATA=true or when API fetch fails.
 * Coordinates are near Sepang, Malaysia (~2.69, 101.75).
 */

const CENTER_LAT = 2.69;
const CENTER_LNG = 101.75;

function offset(i: number, step = 0.01): { lat: number; lng: number } {
  return {
    lat: CENTER_LAT + (i % 3) * step - step,
    lng: CENTER_LNG + Math.floor(i / 3) * step - step,
  };
}

export function getDummyBlokPerancangan(): {
  blok_perancangan: Array<{ gid: number; id: number; sem_rt: string; nama: string; latitude: number; longitude: number; geom?: unknown }>;
} {
  return {
    blok_perancangan: [
      { gid: 1, id: 1, sem_rt: 'RT1', nama: 'Blok A (Dummy)', latitude: offset(0).lat, longitude: offset(0).lng },
      { gid: 2, id: 2, sem_rt: 'RT2', nama: 'Blok B (Dummy)', latitude: offset(1).lat, longitude: offset(1).lng },
      { gid: 3, id: 3, sem_rt: 'RT3', nama: 'Blok C (Dummy)', latitude: offset(2).lat, longitude: offset(2).lng },
    ],
  };
}

export function getDummyBridge(): { bridge: Array<{ gid: number; objectid: number; lable_id: string; route_name: string; park_name: string; latitude_s: number; longitude_: number }> } {
  return {
    bridge: [
      { gid: 1, objectid: 1, lable_id: 'B1', route_name: 'Jalan Dummy 1', park_name: 'Park A', latitude_s: offset(0).lat, longitude_: offset(0).lng },
      { gid: 2, objectid: 2, lable_id: 'B2', route_name: 'Jalan Dummy 2', park_name: 'Park B', latitude_s: offset(1).lat, longitude_: offset(1).lng },
    ],
  };
}

export function getDummyCCTV(): { cctv: Array<{ gid: number; objectid: number; no_cctv: string; lokasi: string; status: string; latitude: number; longitude: number }> } {
  return {
    cctv: [
      { gid: 1, objectid: 1, no_cctv: 'CCTV-D1', lokasi: 'Jalan Demo 1', status: 'Aktif', latitude: offset(0).lat, longitude: offset(0).lng },
      { gid: 2, objectid: 2, no_cctv: 'CCTV-D2', lokasi: 'Jalan Demo 2', status: 'Aktif', latitude: offset(1).lat, longitude: offset(1).lng },
      { gid: 3, objectid: 3, no_cctv: 'CCTV-D3', lokasi: 'Jalan Demo 3', status: 'Aktif', latitude: offset(2).lat, longitude: offset(2).lng },
    ],
  };
}

export function getDummyFeederPillar(): { feeder_pillar: Array<{ gid: number; latitude: number; longitude: number; name?: string }> } {
  return {
    feeder_pillar: [
      { gid: 1, latitude: offset(0).lat, longitude: offset(0).lng, name: 'FP Dummy 1' },
      { gid: 2, latitude: offset(1).lat, longitude: offset(1).lng, name: 'FP Dummy 2' },
    ],
  };
}

export function getDummyLocationMapAset(): { location_map_aset: Array<{ gid: number; latitude: number; longitude: number }> } {
  return {
    location_map_aset: [
      { gid: 1, latitude: offset(0).lat, longitude: offset(0).lng },
      { gid: 2, latitude: offset(1).lat, longitude: offset(1).lng },
    ],
  };
}

export function getDummyLocationMapAsetItem(): { location_map_aset_item: Array<{ gid: number; latitude: number; longitude: number }> } {
  return {
    location_map_aset_item: [
      { gid: 1, latitude: offset(0).lat, longitude: offset(0).lng },
      { gid: 2, latitude: offset(1).lat, longitude: offset(1).lng },
    ],
  };
}

export function getDummyLokasiBanjir(): { lokasi_banjir: Array<{ gid: number; latitude: number; longitude: number; lokasi?: string }> } {
  return {
    lokasi_banjir: [
      { gid: 1, latitude: offset(0).lat, longitude: offset(0).lng, lokasi: 'Lokasi Dummy 1' },
      { gid: 2, latitude: offset(1).lat, longitude: offset(1).lng, lokasi: 'Lokasi Dummy 2' },
    ],
  };
}

export function getDummyTrafficLight(): { 'traffic-light': Array<{ gid: number; latitude: number; longitude: number }> } {
  return {
    'traffic-light': [
      { gid: 1, latitude: offset(0).lat, longitude: offset(0).lng },
      { gid: 2, latitude: offset(1).lat, longitude: offset(1).lng },
    ],
  };
}

export function getDummySignboard(): { signboard: Array<{ gid: number; latitude: number; longitude: number }> } {
  return {
    signboard: [
      { gid: 1, latitude: offset(0).lat, longitude: offset(0).lng },
      { gid: 2, latitude: offset(1).lat, longitude: offset(1).lng },
    ],
  };
}

export function getDummyStreetLighting(): { street_lighting: Array<{ gid: number; latitude: number; longitude: number }> } {
  return {
    street_lighting: [
      { gid: 1, latitude: offset(0).lat, longitude: offset(0).lng },
      { gid: 2, latitude: offset(1).lat, longitude: offset(1).lng },
    ],
  };
}

export function getDummySampahHaram(): { sampah_haram: Array<{ gid: number; latitude: number; longitude: number }> } {
  return {
    sampah_haram: [
      { gid: 1, latitude: offset(0).lat, longitude: offset(0).lng },
      { gid: 2, latitude: offset(1).lat, longitude: offset(1).lng },
    ],
  };
}

export function getDummySportFacility(): { sport_facility: Array<{ gid: number; latitude: number; longitude: number }> } {
  return {
    sport_facility: [
      { gid: 1, latitude: offset(0).lat, longitude: offset(0).lng },
      { gid: 2, latitude: offset(1).lat, longitude: offset(1).lng },
    ],
  };
}

/** Point-style layers: same shape - array of { gid, latitude, longitude } */
function pointLayer(key: string, count = 3): Record<string, Array<{ gid: number; latitude: number; longitude: number }>> {
  const arr = Array.from({ length: count }, (_, i) => ({
    gid: i + 1,
    latitude: offset(i).lat,
    longitude: offset(i).lng,
  }));
  return { [key]: arr };
}

/** ChartingKm requires no_fail_km and geom for map markers */
export function getDummyChartingKm(): {
  charting_km: Array<{ gid: number; no_fail_km: string; latitude?: number; longitude?: number; geom?: unknown }>;
} {
  const count = 3;
  const arr = Array.from({ length: count }, (_, i) => {
    const { lat, lng } = offset(i);
    const geom = {
      type: 'Polygon' as const,
      coordinates: [[[lng - 0.001, lat], [lng + 0.001, lat], [lng + 0.001, lat + 0.001], [lng - 0.001, lat + 0.001], [lng - 0.001, lat]]],
    };
    return {
      gid: i + 1,
      no_fail_km: `Charting KM Dummy ${i + 1}`,
      latitude: lat,
      longitude: lng,
      geom,
    };
  });
  return { charting_km: arr };
}
export const getDummyConstructedSlope = () => pointLayer('constructed_slope');
export const getDummyDrainage = () => pointLayer('drainage');
export const getDummyFlexiblePost = () => pointLayer('flexible_post');
export const getDummyGtmix = () => pointLayer('gtmix');
export const getDummySempadanTaman = () => pointLayer('sempadan_taman');
export const getDummyGtnhSemasa = () => pointLayer('gtnh_semasa');
export const getDummyJalan = () => pointLayer('jalan');
export const getDummyJalanKejuruteraan = () => pointLayer('jalan_kejuruteraan');
export const getDummyKomitedKm = () => pointLayer('komited_km');
export const getDummyNdcdb20 = () => pointLayer('ndcdb20');
export const getDummyNdcdb23 = () => pointLayer('ndcdb23');
export const getDummyPasarAwam = () => pointLayer('pasar_awam');
export const getDummyPasarMalam = () => pointLayer('pasar_malam');
export const getDummyPasarSari = () => pointLayer('pasar_sari');
export const getDummyPasarTani = () => pointLayer('pasar_tani');
export const getDummyRoadMarkingLinear = () => pointLayer('road_marking_linear');
export const getDummyRoadMarkingPoint = () => pointLayer('road_marking_point');
export const getDummyRoadMedian = () => pointLayer('road_median');
export const getDummyRoadShoulder = () => pointLayer('road_shoulder');
export const getDummySempadanDaerah = () => pointLayer('sempadan_daerah');
export const getDummyTamanPerumahan = () => pointLayer('taman_perumahan');
export const getDummyWartaKawasanLapang = () => pointLayer('warta_kawasan_lapang');
export const getDummyZonAhliMajlis = () => pointLayer('zon_ahli_majlis');
export const getDummyRoadHump = () => pointLayer('road_hump');
export const getDummyEarthWork = () => pointLayer('earth_work');

export function getDummyLoranetStreetlight(): { streetlight?: Array<{ gid: number; latitude: number; longitude: number }> } {
  return { streetlight: [{ gid: 1, latitude: offset(0).lat, longitude: offset(0).lng }, { gid: 2, latitude: offset(1).lat, longitude: offset(1).lng }] };
}

// Use dummy data when env is not set to 'false' (so map works without backend by default)
export const USE_MAP_DUMMY_DATA =
  typeof process === 'undefined' || process.env.NEXT_PUBLIC_USE_MAP_DUMMY_DATA !== 'false';
