import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import Hero from '@/components/about/Hero';
import Mission from '@/components/about/mission';
import Vision from '@/components/about/Vision';
import BrandLogos from '@/components/BrandLogos';
import AboutFacts from '@/components/AboutFacts';
import CTA from '@/components/home/CTA';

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
      <AboutFacts />
      <BrandLogos />
      <CTA />
    </>
  )
}

export default page
