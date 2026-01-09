import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { PageContentSchema, MobileConfig, DesktopConfig } from "@/utils/contentSchema";
import { z } from "zod";

export const useAdaptiveContent = (slug: string, deviceType: "mobile" | "desktop") => {
    return useQuery({
        queryKey: ["adaptive-content", slug, deviceType],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("pages")
                .select("*")
                .eq("slug", slug)
                .single();

            if (error) throw error;
            if (!data) throw new Error("No data found");

            // Validate structure (optional but recommended)
            // We parse the whole row to ensure type safety
            // Note: JSON fields come back as any/object from Supabase types, usually need casting or Zod parsing
            const parsedData = PageContentSchema.safeParse(data);

            if (!parsedData.success) {
                console.error("Validation failed:", parsedData.error);
                // Fallback or throw based on strictness
                throw new Error("Invalid data structure");
            }

            // Flatten and return only relevant config
            if (deviceType === "mobile") {
                return parsedData.data.mobile_config;
            } else {
                return parsedData.data.desktop_config;
            }
        },
        // Don't refetch too often for config data
        staleTime: 1000 * 60 * 5,
    });
};
