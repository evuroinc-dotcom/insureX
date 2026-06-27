
'use client';
import { Skeleton } from "@/components/ui/skeleton";
import { DogBreed } from "@/lib/definitions";

interface BreedProfileProps {
    breed: DogBreed | null;
    loading: boolean;
}

export default function BreedProfile({ breed, loading }: BreedProfileProps) {
  if (loading) {
    return (
        <div className="p-6 rounded-xl bg-white shadow-sm border space-y-4">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
            <div className="mt-4 space-y-2">
                {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="h-4 w-full" />
                ))}
            </div>
        </div>
    );
  }

  if (!breed) return <div className="p-6 rounded-xl bg-white shadow-sm border text-center text-muted-foreground">Select a breed to see its profile.</div>;

  return (
    <div className="p-6 rounded-xl bg-white shadow-sm border">
      <h1 className="text-2xl font-semibold">{breed.name}</h1>
      <p className="text-gray-500 mt-1">{breed.size} • {breed.category}</p>

      <ul className="mt-4 space-y-2">
        {breed.sentences.map((s, i) => (
          <li key={i} className="text-gray-700">{s}</li>
        ))}
      </ul>
    </div>
  );
}
