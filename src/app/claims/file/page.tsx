
import { FastFileForm } from '@/app/components/FastFileForm';
import { Header } from '@/app/components/header';
import { Footer } from '@/app/components/footer';

export default function FileClaimPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-gradient-to-br from-[#fdf6ee] to-[#f5e9d8] p-4 sm:p-6 md:p-8">
        <div className="max-w-2xl mx-auto">
          <div className="p-6 sm:p-8 bg-white rounded-xl shadow-lg">
             <h1 className="text-2xl sm:text-3xl font-bold text-center mb-2">File a Claim</h1>
             <p className="text-muted-foreground text-center mb-6">Submit your pet insurance claim in seconds.</p>
            <FastFileForm />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
