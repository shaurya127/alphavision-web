import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { LiveChip } from "@/components/layout/LiveChip";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Header dark chip={<Suspense><LiveChip dark /></Suspense>} />
      <main className="flex flex-1 items-center">
        <div className="container-page py-24 text-center">
          <p className="eyebrow mb-3">404</p>
          <h1 className="display text-[40px] sm:text-[56px]">That page is <em>not here.</em></h1>
          <p className="mx-auto mt-4 max-w-md text-[17px] text-muted">The link may be old or mistyped. Everything on the site is reachable from the home page.</p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/" className="btn-primary h-12 px-6">Go to the home page</Link>
            <Link href="/support" className="btn-secondary h-12 px-6">Get support</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
