import { z } from "zod";

// Schema for optimized assets (images, text)
export const MobileConfigSchema = z.object({
    hero_image: z.string().optional(),
    hero_title: z.string().optional(),
    hero_description: z.string().optional(),
    features: z.array(z.string()).optional(),
    cta_text: z.string().optional(),
});

// Schema for heavy assets (3D models, textures, complex interactions)
export const DesktopConfigSchema = z.object({
    model_url: z.string().optional(),
    environment_map: z.string().optional(),
    animation_speed: z.number().optional(),
    particle_count: z.number().optional(),
    camera_position: z.array(z.number()).optional(),
});

// Main Page Schema
export const PageContentSchema = z.object({
    id: z.string(),
    slug: z.string(),
    desktop_config: DesktopConfigSchema,
    mobile_config: MobileConfigSchema,
});

export type MobileConfig = z.infer<typeof MobileConfigSchema>;
export type DesktopConfig = z.infer<typeof DesktopConfigSchema>;
export type PageContent = z.infer<typeof PageContentSchema>;
