
'use client';
import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PawPrint, Gift, Camera, Upload, PlusCircle, Image as ImageIcon, Calendar, Dog, Video, VideoOff } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const milestones = [
    { id: 1, icon: Gift, text: "Birthday Party", date: "2023-11-20" },
    { id: 2, icon: PawPrint, text: "First Park Visit", date: "2023-08-15" },
];

const MAX_PHOTOS = 10;

type PetProfileTabProps = {
  profileImage: string | undefined;
  onProfileImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
};


export function PetProfileTab({ profileImage, onProfileImageUpload }: PetProfileTabProps) {
  const [dogName, setDogName] = useState('');
  const [milestone, setMilestone] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const { toast } = useToast();
  
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const profileFileInputRef = useRef<HTMLInputElement>(null);
  const galleryFileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const dogProfileImage = PlaceHolderImages.find(p => p.id === 'dog-profile');


  useEffect(() => {
    const name = localStorage.getItem('dogName') || 'Your Pup';
    setDogName(name);

    return () => {
        stopCamera();
    }
  }, []);

  const startCamera = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setHasCameraPermission(false);
      toast({
          variant: "destructive",
          title: "Camera Not Supported",
          description: "Your browser does not support camera access.",
      });
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      setHasCameraPermission(true);
      setIsCameraOn(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setHasCameraPermission(false);
       toast({
          variant: "destructive",
          title: "Camera Access Denied",
          description: "Please enable camera permissions in your browser settings.",
      });
    }
  };

  const stopCamera = () => {
      if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
          streamRef.current = null;
      }
      if(videoRef.current) {
          videoRef.current.srcObject = null;
      }
      setIsCameraOn(false);
  }


  const handleAddMilestone = () => {
    if (milestone.trim() === '') return;
    // In a real app, you'd add this to a backend
    console.log("New Milestone:", milestone);
    setMilestone('');
    toast({
        title: "Milestone Added!",
        description: "Your new memory has been saved.",
    });
  }
  
  const handleGalleryUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      if (photos.length + files.length > MAX_PHOTOS) {
        toast({
          variant: 'destructive',
          title: 'Gallery Full',
          description: `You can only upload up to ${MAX_PHOTOS} photos. Please remove some photos before adding new ones.`,
        });
        if (galleryFileInputRef.current) {
          galleryFileInputRef.current.value = '';
        }
        return;
      }
      const newPhotos: string[] = [];
      for (let i = 0; i < files.length; i++) {
        newPhotos.push(URL.createObjectURL(files[i]));
      }
      setPhotos(prevPhotos => [...prevPhotos, ...newPhotos]);
    }
  };

  const takePicture = () => {
    if (photos.length >= MAX_PHOTOS) {
      toast({
        variant: 'destructive',
        title: 'Gallery Full',
        description: `You already have ${MAX_PHOTOS} photos. Please remove one to add a new one.`,
      });
      return;
    }

    if (videoRef.current && canvasRef.current && isCameraOn) {
      const context = canvasRef.current.getContext('2d');
      if (context) {
        const video = videoRef.current;
        canvasRef.current.width = video.videoWidth;
        canvasRef.current.height = video.videoHeight;
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvasRef.current.toDataURL('image/png');
        setPhotos(prev => [dataUrl, ...prev]);

        toast({
            title: "Photo Captured!",
            description: "A new memory added to the vault.",
        });
      }
    }
  };


  return (
    <div className="grid gap-8 md:grid-cols-3">
        {/* Left Column */}
        <div className="md:col-span-1 space-y-8">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div 
                          className="relative w-12 h-12 p-1 bg-primary/10 rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/20 transition-colors"
                          onClick={() => profileFileInputRef.current?.click()}
                        >
                           {profileImage ? (
                                <Image src={profileImage} alt="Dog Profile" width={40} height={40} className="rounded-full object-cover aspect-square" />
                           ) : (
                                <Dog className="w-6 h-6 text-primary" />
                           )}
                           
                        </div>
                        <input
                            ref={profileFileInputRef}
                            type="file"
                            className="hidden"
                            onChange={onProfileImageUpload}
                            accept="image/*"
                        />
                        <CardTitle className="font-headline text-xl sm:text-2xl">{dogName}'s Story Vault</CardTitle>
                    </div>
                    <CardDescription>Upload photos, vet records, and log milestones.</CardDescription>
                </CardHeader>
                <CardContent>
                    {dogProfileImage && <Image src={dogProfileImage.imageUrl} alt={dogProfileImage.description} width={600} height={400} className="rounded-lg mb-4" data-ai-hint={dogProfileImage.imageHint} />}
                    <p className="text-center text-sm text-muted-foreground">This is the beginning of {dogName}'s beautiful story.</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Add a Milestone</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="space-y-2">
                        <Textarea 
                            placeholder={`What's a new memory with ${dogName}?`} 
                            value={milestone} 
                            onChange={(e) => setMilestone(e.target.value)}
                        />
                    </div>
                    <Button onClick={handleAddMilestone} className="w-full">
                        <PlusCircle className="mr-2" />
                        Save Milestone
                    </Button>
                </CardContent>
            </Card>
        </div>

        {/* Right Column */}
        <div className="md:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-xl sm:text-2xl">Photo &amp; Document Upload</CardTitle>
                    <CardDescription>Add new photos or documents to {dogName}'s vault.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div className="space-y-4">
                           <div className="relative">
                                <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted playsInline />
                                {!isCameraOn && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-muted/80 rounded-md">
                                        <Camera className="w-12 h-12 sm:w-16 sm:h-16 text-muted-foreground/50" />
                                    </div>
                                )}
                           </div>
                           
                           {hasCameraPermission === false && (
                                <Alert variant="destructive">
                                    <Camera className="h-4 w-4" />
                                    <AlertTitle>Camera Access Required</AlertTitle>
                                    <AlertDescription>
                                        Please allow camera access in your browser settings to use this feature.
                                    </AlertDescription>
                                </Alert>
                           )}
                           <div className="flex gap-2">
                            {!isCameraOn ? (
                                <Button onClick={startCamera} className="w-full">
                                    <Video className="mr-2" /> Start Camera
                                </Button>
                            ) : (
                                <Button onClick={stopCamera} variant="outline" className="w-full">
                                    <VideoOff className="mr-2" /> Stop Camera
                                </Button>
                            )}
                           </div>
                           <Button onClick={takePicture} disabled={!isCameraOn} className="w-full">
                               <Camera className="mr-2" /> Take Picture
                           </Button>
                        </div>
                        <div 
                            className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted-foreground/30 p-4 sm:p-8 text-center h-full cursor-pointer"
                            onClick={() => galleryFileInputRef.current?.click()}
                        >
                            <Upload className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">Drag &amp; drop photos or records here, or click to browse.</p>
                            <input
                                ref={galleryFileInputRef}
                                type="file"
                                multiple
                                className="hidden"
                                onChange={handleGalleryUpload}
                                accept="image/*,.pdf,.doc,.docx"
                            />
                            <Button variant="secondary">Upload Files</Button>
                        </div>
                    </div>
                     <canvas ref={canvasRef} style={{ display: 'none' }} />
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-xl sm:text-2xl">Memory Lane</CardTitle>
                    <CardDescription>A gallery of your cherished moments and important records. (Up to {MAX_PHOTOS} photos)</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
                         {photos.map((photo, index) => (
                             <div key={index} className="relative aspect-square">
                                <Image src={photo} alt={`Photo ${index + 1}`} fill objectFit="cover" className="rounded-md" />
                             </div>
                         ))}
                         {photos.length === 0 && (
                            <div className="col-span-full text-center text-muted-foreground py-8">
                                <ImageIcon className="mx-auto h-12 w-12" />
                                <p>Your photo gallery is empty.</p>
                                <p>Add some photos to start your story!</p>
                            </div>
                         )}
                    </div>
                     <div className="mt-6 space-y-4">
                        {milestones.map(m => (
                            <div key={m.id} className="flex items-center gap-4 p-3 bg-muted/50 rounded-lg">
                                <div className="p-2 bg-background rounded-full">
                                    <m.icon className="h-5 w-5 text-primary" />
                                </div>
                                <div className="flex-grow">
                                    <p className="font-medium text-sm sm:text-base">{m.text}</p>
                                </div>
                                <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                                    <Calendar className="h-4 w-4"/>
                                    <span>{m.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

        </div>
    </div>
  );
}
