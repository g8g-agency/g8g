
/**
 * Generates an optimized image URL based on device type.
 * Uses Supabase Image Transformation API.
 * 
 * @param path - The storage path of the image (e.g. 'bucket/image.jpg')
 * @param deviceType - 'mobile' | 'desktop'
 * @returns Optimized URL string
 */
export const getOptimizedImageUrl = (path: string, deviceType: 'mobile' | 'desktop') => {
    if (!path) return '';

    // Assuming Supabase Storage URL format. 
    // You might need to adjust the base URL if using a custom domain or proxy.
    // This constructs the transformation parameters.

    // Example base: https://project.supabase.co/storage/v1/object/public/
    // Transformation: ?width=800&quality=70&format=webp

    const width = deviceType === 'mobile' ? 800 : 1920;
    const quality = deviceType === 'mobile' ? 70 : 90;
    const format = 'webp';

    // Check if path is already a full URL
    if (path.startsWith('http')) {
        const url = new URL(path);
        url.searchParams.set('width', width.toString());
        url.searchParams.set('quality', quality.toString());
        url.searchParams.set('format', format);
        return url.toString();
    }

    // If it's a relative path or storage path, we assume standard Supabase storage usage
    // Ideally, the 'path' comes from the DB as a full public URL or a consistent relative path.
    // Here we append the query params.

    const separator = path.includes('?') ? '&' : '?';
    return `${path}${separator}width=${width}&quality=${quality}&format=${format}`;
};
