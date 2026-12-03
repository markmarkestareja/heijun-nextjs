import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import Hero from '@/components/about/Hero';
import Mission from '@/components/about/mission';
import Vision from '@/components/about/Vision';
import BrandLogos from '@/components/BrandLogos';
import CTA from '@/components/home/CTA';
import Footer from '@/components/Footer';
import Copyright from '@/components/Copyright';

export const metadata: Metadata = pageMetadata({
  title: 'About Us | Heijun Hotel Supplies & General Merchandise',
  description:
    'Learn about Heijun Hotel Supplies & General Merchandise, a trusted wholesale partner for hotel linens, towels, and amenities in the Philippines.',
  path: '/about',
});

function page() {
  return (
    <>
      <Hero />
      <Mission />
      <Vision />
      <BrandLogos />
      <CTA />
      <Footer />
      <Copyright />
    </>
  )
}

export default page
