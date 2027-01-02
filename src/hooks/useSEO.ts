import { useEffect } from "react";
import { setSEO } from "../utils/seo";
import type { SeoConfig } from "../utils/seo";

export function useSEO({ title, description, path }: SeoConfig) {
  useEffect(() => {
    setSEO({ title, description, path });
  }, [description, path, title]);
}
