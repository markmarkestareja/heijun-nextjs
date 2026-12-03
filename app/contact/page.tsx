import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import Hero from '@/components/contact/hero';
import Footer from '@/components/Footer';
import Copyright from '@/components/Copyright';

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us | Heijun Hotel Supplies & General Merchandise',
  description:
    'Get in touch with Heijun Hotel Supplies & General Merchandise. Visit our Angeles City or Boracay branch, call us, or send an inquiry online.',
  path: '/contact',
});

export default function page() {
  return (
    <>
      <Hero />
      <Footer />
      <Copyright />
    </>
  )
}
