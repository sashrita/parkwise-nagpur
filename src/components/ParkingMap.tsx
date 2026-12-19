import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { AvailabilityLevel, ParkingZone } from '../types';
import { NAGPUR_CENTER } from '../data/seedData';

interface MapItem {
  zone: ParkingZone;
  level: AvailabilityLevel;
  label: string;
}

interface ParkingMapProps {
  items: MapItem[];
  height?: string;
  center?: [number, number];
  zoom?: number;
  onSelectZone?: (zoneId: string) => void;
  onPickCoords?: (lat: number, lng: number) => void;
  pickedCoords?: [number, number] | null;
}

const COLOR_MAP: Record<AvailabilityLevel, string> = {
  available: '#059669',
  limited: '#d97706',
  full: '#dc2626',
  unknown: '#64748b',
};

export const ParkingMap: React.FC<ParkingMapProps> = ({
  items,
  height = '340px',
  center = NAGPUR_CENTER,
  zoom = 13,
  onSelectZone,
  onPickCoords,
  pickedCoords,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, { zoomControl: true }).setView(center, zoom);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);
    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    if (onPickCoords) {
      map.on('click', (e: L.LeafletMouseEvent) => {
        onPickCoords(Number(e.latlng.lat.toFixed(5)), Number(e.latlng.lng.toFixed(5)));
      });
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const layer = markersLayerRef.current;
    if (!layer) return;
    layer.clearLayers();

    items.forEach(({ zone, level, label }) => {
      const marker = L.circleMarker([zone.latitude, zone.longitude], {
        radius: 9,
        fillColor: COLOR_MAP[level],
        color: '#ffffff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.92,
      });
      marker.bindPopup(
        `<div style="min-width:170px">
          <div style="font-weight:600;font-size:13px;color:#0f172a">${zone.name}</div>
          <div style="font-size:11px;color:#475569;margin:2px 0">${zone.locality} &bull; ${zone.ward}</div>
          <div style="font-size:11px;font-weight:600;color:${COLOR_MAP[level]}">${label}</div>
        </div>`
      );
      if (onSelectZone) {
        marker.on('click', () => onSelectZone(zone.id));
      }
      marker.addTo(layer);
    });

    if (pickedCoords) {
      L.marker(pickedCoords).addTo(layer).bindPopup('Selected location');
    }
  }, [items, pickedCoords, onSelectZone]);

  return (
    <div
      ref={containerRef}
      style={{ height }}
      className="w-full rounded border border-slate-200 overflow-hidden bg-slate-100"
    />
  );
};
