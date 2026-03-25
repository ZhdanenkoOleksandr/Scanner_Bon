import { create } from "zustand";
import { Business, MapFilters } from "@/lib/types";
interface MapState {
  businesses: Business[]; selected?: Business;
  filters: MapFilters; isLoading: boolean;
  setBusinesses: (b: Business[]) => void;
  selectBusiness: (b?: Business) => void;
  setFilters: (f: Partial<MapFilters>) => void;
  setLoading: (v: boolean) => void;
}
export const useMapStore = create<MapState>((set) => ({
  businesses: [], selected: undefined,
  filters: { showConnected: true, showNotConnected: true, showHighPotential: true },
  isLoading: false,
  setBusinesses: (businesses) => set({ businesses }),
  selectBusiness: (selected) => set({ selected }),
  setFilters: (f) => set((state) => ({ filters: { ...state.filters, ...f } })),
  setLoading: (isLoading) => set({ isLoading }),
}));