import { MetadataRoute } from 'next';
import { conditionCategories } from '@/data/conditions';
import { therapies } from '@/data/therapies';
import fs from 'fs';
import path from 'path';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.omshreeayur.com';

  const staticRoutes = [
    '', 
    '/about', 
    '/about/doctors',
    '/about/history',
    '/about/why-omshree',
    '/contact', 
    '/international-patients',
    '/ayurveda',
    '/ayurveda/kerala',
    '/ayurveda/panchakarma',
    '/ayurveda/consultation',
    '/treatments',
    '/treatments/therapies',
    '/conditions',
    '/patient-care',
    '/patient-care/consultation',
    '/patient-care/facilities',
    '/patient-care/journey',
    '/patient-care/tariff',
    '/patient-care/challenging-offer',
    '/blog',
    '/testimonials',
    '/products',
    '/products/kafastha',
    '/terms-and-conditions',
    '/privacy-policy'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Map Condition Categories
  const categoryRoutes = conditionCategories.map(cat => ({
    url: `${baseUrl}/conditions/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // Map Individual Conditions (exclude topics consolidated onto /treatments/ to avoid duplicates)
  const conditionRoutes = conditionCategories.flatMap(cat => 
    cat.conditions
      .filter(cond => !cond.treatmentSlug)
      .map(cond => ({
        url: `${baseUrl}/conditions/${cat.slug}/${cond.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
      }))
  );

  // Map Therapies
  const therapyRoutes = therapies.map(therapy => ({
    url: `${baseUrl}/treatments/therapies/${therapy.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // Map Treatments (read dynamically using canonical slug from JSON)
  const treatmentsDir = path.join(process.cwd(), 'src', 'data', 'treatments');
  const treatmentFiles = fs.existsSync(treatmentsDir) ? fs.readdirSync(treatmentsDir).filter(f => f.endsWith('.json')) : [];
  const seenTreatmentSlugs = new Set<string>();
  const treatmentRoutes = treatmentFiles.flatMap(file => {
    const raw = fs.readFileSync(path.join(treatmentsDir, file), 'utf8');
    const parsed = JSON.parse(raw) as { slug?: string };
    const slug = parsed.slug || file.replace('.json', '');
    if (seenTreatmentSlugs.has(slug)) return [];
    seenTreatmentSlugs.add(slug);
    return [{
      url: `${baseUrl}/treatments/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }];
  });

  // Map Blog Articles
  const blogRoutes = [
    {
      url: `${baseUrl}/blog/ayurvedic-approach-to-asthma-management`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/osteoarthritis-and-knee-pain`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/asthma-and-ayurveda`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/why-do-i-get-migraines`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/what-is-ejection-fraction-and-what-does-it-tell-you-about-heart-function`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/what-is-an-echocardiogram`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/how-to-stop-snoring-naturally-without-surgery`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/can-liver-cirrhosis-be-managed-with-ayurveda`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/low-blood-pressure-treatment`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ];

  return [...staticRoutes, ...categoryRoutes, ...conditionRoutes, ...therapyRoutes, ...treatmentRoutes, ...blogRoutes];
}
