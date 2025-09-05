import Providers from '@/app/providers/providers';
import { ModeToggle } from '@/components/theme/mode-toggle';
import { ThemeProvider } from '@/components/theme/theme-provider';
import { Separator } from '@/components/ui/separator';
import { Heart } from 'lucide-react';
import type { Metadata } from 'next';
import { Button } from '../components/ui/button';
import './globals.css';

export const metadata: Metadata = {
  title: 'TymiraHealth - Excellence in Healthcare',
  description:
    'Professional healthcare services with expert physicians, advanced technology, and personalized care. Book your appointment today.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Providers>
            <header className="top-0 z-10 sticky bg-background/70 backdrop-blur border-b">
              <div className="flex justify-between items-center h-14 container">
                <div className="font-medium">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <div className="flex items-center gap-2">
                  <ModeToggle />
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Book Appointment
                  </Button>
                </div>
              </div>
              <Separator />
            </header>
            <main className="py-8 container">{children}</main>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
