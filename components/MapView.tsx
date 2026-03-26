"use client";
import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { useMapStore } from "@/store/useMapStore";
import { STATUS_COLORS } from "@/lib/types";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

export default function MapView() {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);
  const { setBusinesses, selectBusiness, setLoading } = useMapStore();

  useEffect(() => {
    if (initialized.current || !containerRef.current) return;
    initialized.current = true;

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [30.5234, 50.4501],
      zoom: 13,
      attributionControl: false,
    });

    map.addControl(new mapboxgl.NavigationControl(), "bottom-right");

    map.on("load", () => {
      setLoading(true);
      fetch("/api/businesses")
        .catch(() => null);

      const businesses = [
        { id: "1", name: "Auto Center Kyiv", lat: 50.4501, lng: 30.5234, status: "CONNECTED" as const, auraScore: 82, address: "15 Khreshchatyk St", phone: "+380 44 123 4567", category: "Automotive" },
        { id: "2", name: "WOG Gas Station", lat: 50.451, lng: 30.52, status: "NOT_CONNECTED" as const, address: "8 Vasylkivska St", phone: "+380 44 234 5678", category: "Fuel" },
        { id: "3", name: "Master Car Service", lat: 50.452, lng: 30.525, status: "HIGH_POTENTIAL" as const, auraScore: 67, address: "22 Antonovycha St", phone: "+380 44 345 6789", category: "Car Service" },
        { id: "4", name: "CityMall Shopping", lat: 50.4485, lng: 30.5267, status: "CONNECTED" as const, auraScore: 91, address: "3 Baseina St", phone: "+380 44 456 7890", category: "Retail" },
        { id: "5", name: "Pravda Beer Theatre", lat: 50.4532, lng: 30.5198, status: "HIGH_POTENTIAL" as const, auraScore: 74, address: "32 Rohnidynska St", phone: "+380 44 567 8901", category: "Restaurant" },
        { id: "6", name: "Smart Pharmacy", lat: 50.4495, lng: 30.5315, status: "NOT_CONNECTED" as const, address: "7 Saksahanskoho St", phone: "+380 44 678 9012", category: "Healthcare" },
        { id: "7", name: "Silpo Supermarket", lat: 50.4518, lng: 30.5155, status: "CONNECTED" as const, auraScore: 88, address: "12 Lva Tolstoho St", phone: "+380 44 789 0123", category: "Grocery" },
      ];

      setBusinesses(businesses);
      setLoading(false);

      businesses.forEach((b) => {
        const color = STATUS_COLORS[b.status];
        const el = document.createElement("div");
        el.style.width = "18px";
        el.style.height = "18px";
        el.style.borderRadius = "50%";
        el.style.background = color;
        el.style.border = "2px solid white";
        el.style.boxShadow = `0 0 10px ${color}`;
        el.style.cursor = "pointer";
        el.addEventListener("click", () => selectBusiness(b));
        new mapboxgl.Marker(el).setLngLat([b.lng, b.lat]).addTo(map);
      });
    });
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
    />
  );
}
