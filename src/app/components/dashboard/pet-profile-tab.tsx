
'use client';
import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PawPrint, Gift, Camera, Upload, PlusCircle, Image as ImageIcon, Calendar, Dog, Video, VideoOff, Loader2, Edit, Check } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, setDoc } from 'firebase/firestore';

type Milestone = {
    id: number;
    icon: React.ElementType;
    text: string;
    date: string;
};

const initialMilestones: Milestone[] = [
    { id: 1, icon: Gift, text: "Birthday Party", date: "2023-11-20" },
    { id: 2, icon: PawPrint, text: "First Park Visit", date: "2023-08-15" },
];

const MAX_PHOTOS = 10;

export function PetProfileTab() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

  // Firestore Fetch for Pet Data
  const petDocRef = useMemoFirebase(() => {
    if (!db || !user) return null;
    return doc(db, 'users', user.uid, 'pets', 'pet_1');
  }, [db, user]);

  const { data: petData, isLoading: isPetLoading } = useDoc(petDocRef);

  const [dogName, setDogName] = useState('Your Pup');
  const [isEditingName, setIsEditingName] = useState(false);
  const [newMilestoneText, setNewMilestoneText] = useState('');
  const [milestones, setMilestones] = useState<Milestone[]>(initialMilestones);
  const [photos, setPhotos] = useState<string[]>([]);
  
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const profileFileInputRef = useRef<HTMLInputElement>(null);
  const galleryFileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isProfilePicUploading, setIsProfilePicUploading] = useState(false);

  const dogProfileImagePlaceholder = PlaceHolderImages.find(p => p.id === 'dog-profile');
  const [profileImage, setProfileImage] = useState<string | undefined>(dogProfileImagePlaceholder?.imageUrl);

  useEffect(() => {
    if (petData?.name) {
        setDogName(petData.name);
    }
  }, [petData]);

  useEffect(() => {
     const savedProfileImage = localStorage.getItem('dogProfileImage');
    if (savedProfileImage) {
        setProfileImage(savedProfileImage);
    }
    return () => {
        stopCamera();
    }
  }, []);
  
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setDogName(e.target.value);
  }

  const handleSaveName = async () => {
      if (user && db) {
        try {
            await setDoc(doc(db, 'users', user.uid, 'pets', 'pet_1'), { name: dogName }, { merge: true });
            setIsEditingName(false);
            toast({
                title: "Name Updated!",
                description: `Your pet's name has been updated to ${dogName} in the vault.`,
            });
        } catch (e) {
            toast({ variant: 'destructive', title: 'Error', description: 'Failed to update name.' });
        }
      }
  };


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
    if (newMilestoneText.trim() === '') return;
    
    const newMilestone: Milestone = {
        id: Date.now(),
        icon: PawPrint, // Default icon for new milestones
        text: newMilestoneText.trim(),
        date: new Date().toISOString().split('T')[0], // a YYYY-MM-DD format
    };
    
    setMilestones(prev => [newMilestone, ...prev]);
    setNewMilestoneText('');
    toast({
        title: "Milestone Added!",
        description: "Your new memory has been saved.",
    });
  }

  const uploadFile = async (file: File, isProfilePic: boolean = false) => {
    if (!isProfilePic && photos.length >= MAX_PHOTOS) {
      toast({
        variant: 'destructive',
        title: 'Gallery Full',
        description: `You can only upload up to ${MAX_PHOTOS} photos. Please remove some photos before adding new ones.`,
      });
      return;
    }

    isProfilePic ? setIsProfilePicUploading(true) : setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload-image', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Upload failed');
      }
      
      if (isProfilePic) {
        setProfileImage(result.secure_url);
        localStorage.setItem('dogProfileImage', result.secure_url);
        toast({
          title: 'Profile Photo Updated!',
          description: 'Your new photo has been saved.',
        });
      } else {
        setPhotos(prevPhotos => [result.secure_url, ...prevPhotos]);
        toast({
          title: 'Photo Uploaded!',
          description: 'Your new memory has been saved to the vault.',
        });
      }

    } catch (error: any) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Upload Error',
        description: error.message || 'Could not upload the photo.',
      });
    } finally {
      isProfilePic ? setIsProfilePicUploading(false) : setIsUploading(false);
    }
  };
  
  const handleGalleryUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      uploadFile(file);
    }
    // Clear the input value to allow re-uploading the same file
    if (galleryFileInputRef.current) {
        galleryFileInputRef.current.value = '';
    }
  };

  const handleProfileImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        uploadFile(file, true);
    }
    // Clear the input value
    if (profileFileInputRef.current) {
        profileFileInputRef.current.value = '';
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
        canvasRef.current.toBlob(async (blob) => {
            if(blob) {
                const file = new File([blob], `capture-${Date.now()}.png`, { type: 'image/png' });
                await uploadFile(file);
            }
        }, 'image/png');
      }
    }
  };


  return (
    <div className="space-y-8">
        <Card className="overflow-hidden">
            {dogProfileImagePlaceholder && (
              <div className="h-40 bg-cover bg-center" style={{backgroundImage: `url(${dogProfileImagePlaceholder.imageUrl})`}} data-ai-hint={dogProfileImagePlaceholder.imageHint}>
              </div>
            )}
            <div className="bg-card p-4">
                <CardHeader className="flex flex-col sm:flex-row items-center gap-4 -mt-20 z-10 p-0">
                    <div 
                      className="relative w-28 h-28 sm:w-32 sm:h-32 p-1 bg-background rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/20 transition-colors ring-4 ring-background shrink-0"
                      onClick={() => !isProfilePicUploading && profileFileInputRef.current?.click()}
                    >
                       {isProfilePicUploading ? (
                           <Loader2 className="w-16 h-16 text-primary animate-spin" />
                       ) : profileImage ? (
                            <Image src={profileImage} alt="Dog Profile" width={120} height={120} className="rounded-full object-cover aspect-square" />
                       ) : (
                            <Dog className="w-16 h-16 text-primary" />
                       )}
                       {!isProfilePicUploading && (
                           <div className="absolute bottom-1 right-1 bg-primary text-primary-foreground rounded-full p-1.5">
                               <Camera className="w-4 h-4"/>
                           </div>
                       )}
                    </div>
                    <input
                        ref={profileFileInputRef}
                        type="file"
                        className="hidden"
                        onChange={handleProfileImageUpload}
                        accept="image/*"
                        disabled={isProfilePicUploading}
                    />
                    <div className="text-center sm:text-left flex-1 min-w-0">
                         <div className="flex items-center gap-2 justify-center sm:justify-start">
                            {isEditingName ? (
                                <Input 
                                    value={dogName} 
                                    onChange={handleNameChange}
                                    onBlur={handleSaveName}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                                    autoFocus
                                    className="text-2xl sm:text-4xl font-bold font-headline h-auto p-1 max-w-[250px]"
                                />
                            ) : (
                                <CardTitle className="font-headline text-2xl sm:text-4xl truncate">
                                    {isPetLoading ? '...' : dogName}'s Story Vault
                                </CardTitle>
                            )}
                            <Button variant="ghost" size="icon" onClick={() => isEditingName ? handleSaveName() : setIsEditingName(true)} className="h-8 w-8">
                                {isEditingName ? <Check className="h-5 w-5 text-primary" /> : <Edit className="h-5 w-5 text-muted-foreground" />}
                            </Button>
                        </div>
                        <CardDescription className="text-base">
                            {petData ? `${petData.type} • ${petData.breed || 'Mixed Breed'} • ${petData.age || '0'} years old` : 'This is the beginning of your beautiful story.'}
                        </CardDescription>
                    </div>
                </CardHeader>
            </div>
        </Card>
        
        <div className="grid gap-8 md:grid-cols-2">
            {/* Left Column: Capture */}
            <div className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-xl sm:text-2xl">Capture a New Memory</CardTitle>
                        <CardDescription>Add new photos to {dogName}'s vault using your camera or by uploading files.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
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
                                <Button onClick={startCamera} className="w-full" disabled={isUploading}>
                                    <Video className="mr-2" /> Start Camera
                                </Button>
                            ) : (
                                <>
                                <Button onClick={stopCamera} variant="outline" className="w-full" disabled={isUploading}>
                                    <VideoOff className="mr-2" /> Stop Camera
                                </Button>
                                <Button onClick={takePicture} className="w-full" disabled={isUploading}>
                                   {isUploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Camera className="mr-2" />}
                                   {isUploading ? "Uploading..." : "Take Picture"}
                                </Button>
                                </>
                            )}
                           </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-card px-2 text-muted-foreground">Or</span>
                            </div>
                        </div>
                        <div 
                            className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted-foreground/30 p-4 sm:p-8 text-center h-full cursor-pointer hover:border-primary/50 hover:bg-primary/10 transition-colors"
                            onClick={() => !isUploading && galleryFileInputRef.current?.click()}
                        >
                            {isUploading ? (
                                <>
                                 <Loader2 className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground animate-spin" />
                                 <p className="text-sm text-muted-foreground">Uploading, please wait...</p>
                                </>
                            ) : (
                                <>
                                    <Upload className="w-8 h-8 sm:w-10 sm:h-10 text-muted-foreground" />
                                    <p className="text-sm text-muted-foreground">Drag & drop photos or records here, or click to browse.</p>
                                </>
                            )}
                            <input
                                ref={galleryFileInputRef}
                                type="file"
                                className="hidden"
                                onChange={handleGalleryUpload}
                                accept="image/*,.pdf,.doc,.docx"
                                disabled={isUploading}
                            />
                        </div>
                         <canvas ref={canvasRef} style={{ display: 'none' }} />
                    </CardContent>
                </Card>
            </div>

            {/* Right Column: Display */}
            <div className="space-y-8">
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-xl sm:text-2xl">Memory Lane</CardTitle>
                        <CardDescription>A gallery of your cherished moments and important records. (Up to {MAX_PHOTOS} photos)</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4">
                             {photos.map((photoUrl, index) => (
                                 <div key={index} className="relative aspect-square">
                                    <Image src={photoUrl} alt={`Photo ${index + 1}`} fill style={{objectFit:"cover"}} className="rounded-md" />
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
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Milestone Journal</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="space-y-2">
                            <Textarea 
                                placeholder={`What's a new memory with ${dogName}?`} 
                                value={newMilestoneText} 
                                onChange={(e) => setNewMilestoneText(e.target.value)}
                            />
                        </div>
                        <Button onClick={handleAddMilestone} className="w-full">
                            <PlusCircle className="mr-2" />
                            Save Milestone
                        </Button>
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
    </div>
  );
}
