import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Icons } from '@/app/components/icons';

export default function OnboardingPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-dog');

  return (
    <main className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
      <div className="relative z-10 flex flex-col items-center text-center text-primary-foreground p-4">
        <Icons.GlowingShield className="h-24 w-24 text-primary mb-6" />
        
        <h1 className="font-headline text-4xl md:text-6xl font-bold mb-4 max-w-2xl leading-tight">
          Protect your pup. Earn while you walk.
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-md">
          Join EvuroDogWalk x InsureChime for smart pet coverage that rewards you.
        </p>
        <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-7 px-10 rounded-full font-bold">
          <Link href="/coverage">Get Smart Pet Coverage</Link>
        </Button>
      </div>
    </main>
  );
}
