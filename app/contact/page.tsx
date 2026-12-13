import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/site';
import Hero from '@/components/contact/hero';

export const metadata: Metadata = pageMetadata({
  title: 'Contact Us | Heijun Hotel Supply',
  description:
    'Get in touch with Heijun Hotel Supply & General Merchandise. Visit our Angeles City or Boracay branch, call us, or send an inquiry online.',
  path: '/contact',
});

export default function page() {
  return (
    <>
      <Hero />
    </>
  )
}
