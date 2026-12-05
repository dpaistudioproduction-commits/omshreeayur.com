import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
    optimizePackageImports: ['lucide-react', '@radix-ui/react-accordion', '@radix-ui/react-slot', '@base-ui/react'],
  },
  turbopack: {},
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [70, 75],
    minimumCacheTTL: 31536000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'omshreeayur.com',
      },
      {
        protocol: 'https',
        hostname: 'www.omshreeayur.com',
      }
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'omshreeayur.com',
          },
        ],
        destination: 'https://www.omshreeayur.com/:path*',
        permanent: true,
      },
      {
        source: '/about-our-hospital',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/our-treatments',
        destination: '/treatments',
        permanent: true,
      },
      {
        source: '/kerala-ayurveda',
        destination: '/ayurveda/kerala',
        permanent: true,
      },
      {
        source: '/facilities',
        destination: '/patient-care/facilities',
        permanent: true,
      },
      {
        source: '/packages',
        destination: '/treatments',
        permanent: true,
      },
      {
        source: '/ulcerative-colitis-treatment-omshree-sidha-hospitals-ayurvedic-approach-vs-modern-medicine',
        destination: '/treatments/ulcerative-colitis',
        permanent: true,
      },
      // Historical WordPress Blog Redirects (Phase 3A: Safe Verified Mappings)
      {
        source: '/ayurvedic-solutions-for-migraine-relief-and-long-term-balance',
        destination: '/blog/why-do-i-get-migraines',
        permanent: true,
      },
      {
        source: '/blog/ayurveda-treatment-for-asthma',
        destination: '/blog/asthma-and-ayurveda',
        permanent: true,
      },
      {
        source: '/blog/ayurvedic-herbal-remedies-for-asthma',
        destination: '/blog/asthma-and-ayurveda',
        permanent: true,
      },
      {
        source: '/cochin-office-inauguration',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/liver-cirrhosis-treatment-in-ayurveda',
        destination: '/blog/can-liver-cirrhosis-be-managed-with-ayurveda',
        permanent: true,
      },
      {
        source: '/low-heart-ejection-fraction-low-e-f',
        destination: '/blog/what-is-ejection-fraction-and-what-does-it-tell-you-about-heart-function',
        permanent: true,
      },
      {
        source: '/why-ayurvedic-treatment-for-asthma-focuses-on-balancing-kapha-and-vata',
        destination: '/blog/asthma-and-ayurveda',
        permanent: true,
      },
      {
        source: '/why-do-people-snore-causes-ayurvedic-solutions',
        destination: '/blog/how-to-stop-snoring-naturally-without-surgery',
        permanent: true,
      },
      {
        source: '/our-challenging-offer',
        destination: '/patient-care/challenging-offer',
        permanent: true,
      },
      {
        source: '/offers/heart-disease',
        destination: '/treatments/heart-disease',
        permanent: true,
      },
      {
        source: '/terms',
        destination: '/terms-and-conditions',
        permanent: true,
      },
      {
        source: '/conditions/hepatic/liver-cirrhosis',
        destination: '/treatments/liver-cirrhosis',
        permanent: true,
      },
      {
        source: '/conditions/hepatic',
        destination: '/conditions/liver',
        permanent: true,
      },
      // Consolidated Duplicate Condition -> Authoritative Treatment Redirects
      {
        source: '/conditions/cardiovascular/blood-pressure',
        destination: '/treatments/blood-pressure',
        permanent: true,
      },
      {
        source: '/conditions/cardiovascular/cholesterol',
        destination: '/treatments/cholesterol',
        permanent: true,
      },
      {
        source: '/conditions/liver/fatty-liver',
        destination: '/treatments/fatty-liver',
        permanent: true,
      },
      {
        source: '/conditions/liver/hepatitis',
        destination: '/treatments/hepatitis-a-jaundice-b-and-c',
        permanent: true,
      },
      {
        source: '/conditions/liver/liver-cirrhosis',
        destination: '/treatments/liver-cirrhosis',
        permanent: true,
      },
      {
        source: '/conditions/gastrointestinal/ibs',
        destination: '/treatments/irritable-bowel-syndrome-ibs',
        permanent: true,
      },
      {
        source: '/conditions/gastrointestinal/crohns-disease',
        destination: '/treatments/crohns-disease-inflammatory-bowel-disease-ibd',
        permanent: true,
      },
      {
        source: '/treatments/crohns-disease',
        destination: '/treatments/crohns-disease-inflammatory-bowel-disease-ibd',
        permanent: true,
      },
      {
        source: '/conditions/gastrointestinal/ulcerative-colitis',
        destination: '/treatments/ulcerative-colitis',
        permanent: true,
      },
      {
        source: '/conditions/gastrointestinal/acidity',
        destination: '/treatments/acidity',
        permanent: true,
      },
      {
        source: '/conditions/gastrointestinal/piles',
        destination: '/treatments/piles',
        permanent: true,
      },
      {
        source: '/conditions/gastrointestinal/fistula',
        destination: '/treatments/fistula',
        permanent: true,
      },
      {
        source: '/conditions/neurological/stroke',
        destination: '/treatments/strokeparalysiscva',
        permanent: true,
      },
      {
        source: '/conditions/neurological/paralysis',
        destination: '/treatments/strokeparalysiscva',
        permanent: true,
      },
      {
        source: '/conditions/neurological/migraine',
        destination: '/treatments/migraine',
        permanent: true,
      },
      {
        source: '/conditions/neurological/vertigo',
        destination: '/treatments/vertigo',
        permanent: true,
      },
      {
        source: '/conditions/musculoskeletal/osteoarthritis-knee-pain',
        destination: '/treatments/osteoarthritis-knee-pain',
        permanent: true,
      },
      {
        source: '/conditions/musculoskeletal/rheumatoid-arthritis',
        destination: '/treatments/rheumatoid-arthritis',
        permanent: true,
      },
      {
        source: '/conditions/musculoskeletal/cervical-lumbar-spondylosis',
        destination: '/treatments/cervical-lumbar-spondylosis',
        permanent: true,
      },
      {
        source: '/conditions/musculoskeletal/sciatica',
        destination: '/treatments/sciatica',
        permanent: true,
      },
      {
        source: '/conditions/musculoskeletal/ankylosing-spondylitis',
        destination: '/treatments/ankylosing-spondylitis',
        permanent: true,
      },
      {
        source: '/conditions/respiratory/asthma-treatment',
        destination: '/treatments/asthma-treatment',
        permanent: true,
      },
      {
        source: '/conditions/respiratory/copd-chronic-obstructive-pulmonary-disease',
        destination: '/treatments/copd-chronic-obstructive-pulmonary-disease',
        permanent: true,
      },
      {
        source: '/conditions/respiratory/sinusitis-treatment',
        destination: '/treatments/sinusitis-treatment',
        permanent: true,
      },
      {
        source: '/conditions/respiratory/sneezing-treatment',
        destination: '/treatments/sneezing-treatment',
        permanent: true,
      },
      {
        source: '/conditions/skin/psoriasis',
        destination: '/treatments/psoriasis',
        permanent: true,
      },
      {
        source: '/conditions/skin/eczema',
        destination: '/treatments/eczema',
        permanent: true,
      },
      {
        source: '/conditions/skin/vitiligo',
        destination: '/treatments/vitiligo',
        permanent: true,
      },
      {
        source: '/conditions/skin/dandruff',
        destination: '/treatments/dandruff',
        permanent: true,
      },
      {
        source: '/testimonials/jemini',
        destination: '/treatments/varicose-veins',
        permanent: true,
      },
      {
        source: '/testimonials/santhosh-kumar',
        destination: '/treatments/varicose-veins',
        permanent: true,
      },
      {
        source: '/testimonials/sini-jomon',
        destination: '/treatments/varicose-veins',
        permanent: true,
      },
      {
        source: '/testimonials/vijayamma-vijayan',
        destination: '/treatments/osteoarthritis-knee-pain',
        permanent: true,
      },
      {
        source: '/testimonials/elizabeth-mathew',
        destination: '/treatments/cervical-lumbar-spondylosis',
        permanent: true,
      },
      {
        source: '/testimonials/molly-joseph',
        destination: '/treatments/cervical-lumbar-spondylosis',
        permanent: true,
      },
      {
        source: '/testimonials/mr-rajumon-p-c',
        destination: '/treatments/heart-disease-and-blocks',
        permanent: true,
      },
      {
        source: '/testimonials/n-chandrashekar',
        destination: '/treatments/psoriasis',
        permanent: true,
      },
    ]
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
