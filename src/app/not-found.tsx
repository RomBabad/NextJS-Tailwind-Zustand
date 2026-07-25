import Link from 'next/link';

import { routes } from '@/shared/routes';
import { Button } from '@/shared/ui/shadcn/button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none">
        {/* Large rotating triangle */}
        <div
          className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-muted opacity-20 animate-spin"
          style={{
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
            animationDuration: '20s',
          }}
        ></div>

        {/* Floating circles */}
        <div className="absolute top-1/3 right-1/4 w-16 h-16 border border-muted-foreground rounded-full opacity-30 animate-pulse"></div>
        <div
          className="absolute bottom-1/3 left-1/3 w-8 h-8 bg-muted rounded-full opacity-40 animate-bounce"
          style={{ animationDuration: '3s' }}
        ></div>

        {/* Diagonal lines */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-muted to-transparent opacity-20"></div>
          <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-muted to-transparent opacity-20"></div>
        </div>
      </div>

      <div className="text-center space-y-12 max-w-2xl mx-auto relative z-10">
        <div className="relative">
          <h1 className="text-[12rem] md:text-[16rem] font-black text-foreground tracking-tighter leading-none relative">
            4
            <span className="relative inline-block">
              0{/* Overlapping geometric shape on the 0 */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 md:w-32 md:h-32 border-4 border-muted rotate-45 opacity-60"></div>
              </div>
            </span>
            4
          </h1>

          <div className="flex justify-center mt-4">
            <div className="w-32 h-1 bg-foreground animate-pulse"></div>
            <div className="w-8 h-1 bg-muted ml-2 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="w-4 h-1 bg-muted-foreground ml-2 animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-wide">СТРАНИЦА НЕ НАЙДЕНА</h2>
          <p className="text-muted-foreground text-xl leading-relaxed max-w-lg mx-auto font-light">
            К сожалению, страница, которую вы ищете, не существует или была перемещена.
          </p>
        </div>

        <div className="pt-8">
          <Button
            asChild
            size="lg"
            className="px-12 py-4 text-lg font-semibold tracking-wide border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-300 transform hover:scale-105"
          >
            <Link href={routes.home}>ВЕРНУТЬСЯ ДОМОЙ</Link>
          </Button>
        </div>

        <div className="pt-12">
          <p className="text-muted text-sm tracking-widest uppercase opacity-60">Ошибка • 404 • Не найдено</p>
        </div>
      </div>
    </div>
  );
}
