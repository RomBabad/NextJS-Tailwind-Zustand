import { BaseLayoutWidget } from '@/widgets/layouts/base-layout';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <BaseLayoutWidget>
      <section className="h-full w-full flex items-center justify-center">
        <div className="w-full max-w-lg">{children}</div>
      </section>
    </BaseLayoutWidget>
  );
}
