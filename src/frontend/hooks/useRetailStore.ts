"use client";

import getRetailStore from "@/frontend/stores/retailStore";

export function useRetailStore() {
  return getRetailStore();
}
