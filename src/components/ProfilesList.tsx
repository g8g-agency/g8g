import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Profile {
    id: string;
    username: string | null;
    full_name: string | null;
    avatar_url: string | null;
    website: string | null;
}

const ProfilesList = () => {
    const [profiles, setProfiles] = useState<Profile[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        const fetchProfiles = async () => {
            try {
                const { data, error } = await supabase
                    .from('profiles')
                    .select('*');

                if (error) throw error;

                setProfiles(data || []);
            } catch (err) {
                console.error('Error fetching profiles:', err);
                setError(err instanceof Error ? err.message : 'An unknown error occurred');
                toast({
                    title: "Error fetching profiles",
                    description: "Please check your connection or database permissions.",
                    variant: "destructive",
                });
            } finally {
                setLoading(false);
            }
        };

        fetchProfiles();
    }, [toast]);

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500">
                <p>Error: {error}</p>
                <p className="text-sm mt-2 text-red-500/80">
                    Note: Ensure you have created the 'profiles' table in your Supabase dashboard using the updated `supabase_schema.sql`.
                </p>
            </div>
        );
    }

    if (profiles.length === 0) {
        return (
            <div className="text-center py-12 text-muted-foreground">
                No profiles found.
            </div>
        );
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {profiles.map((profile) => (
                <div key={profile.id} className="p-6 rounded-lg border bg-card text-card-foreground shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        {profile.avatar_url ? (
                            <img
                                src={profile.avatar_url}
                                alt={profile.username || "User"}
                                className="w-12 h-12 rounded-full object-cover bg-secondary"
                            />
                        ) : (
                            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-lg font-bold">
                                {(profile.username?.[0] || profile.full_name?.[0] || "?").toUpperCase()}
                            </div>
                        )}
                        <div>
                            <h3 className="font-semibold">{profile.full_name || "Unknown Name"}</h3>
                            <p className="text-sm text-muted-foreground">@{profile.username || "username"}</p>
                        </div>
                    </div>
                    {profile.website && (
                        <a
                            href={profile.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline block mt-2"
                        >
                            {profile.website}
                        </a>
                    )}
                </div>
            ))}
        </div>
    );
};

export default ProfilesList;
