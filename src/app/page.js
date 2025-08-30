import GalleryClient from './GalleryClient';

export async function generateMetadata({ searchParams }) {
  // const imageUrl = searchParams.image || null;
  const resolvedSearchParams = await searchParams;
  const imageUrl = resolvedSearchParams.image || null;
  console.log('generateMetadata called with imageUrl:', imageUrl);

// return section
  return {
    title: 'Dynamic Twitter Card Image Upload',
    description: 'Upload an image and share it on Twitter with preview',
    twitter: {
      card: 'summary_large_image',
      site: '@GGoldengate',
      creator: '@GGoldengate',
      title: 'Uploaded Image Preview',
      description: 'Check out the image I just uploaded!',
      images: imageUrl ? [{ url: imageUrl, alt: 'Uploaded Image' }] : [],
    },
    openGraph: {
      title: 'Uploaded Image Preview',
      description: 'Check out the image I just uploaded!',
      images: imageUrl
        ? [{ url: imageUrl, alt: 'Uploaded Image', width: 1200, height: 630 }]
        : [],
    },
  };
}

export default function Page() {
  return (
    <main className="flex flex-col items-center justify-center py-10 px-4 gap-6 min-h-screen">
      <GalleryClient />
    </main>
  );
}
