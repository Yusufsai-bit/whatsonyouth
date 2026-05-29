import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SEO from '@/components/SEO';
import { Download, FileImage, Image as ImageIcon } from 'lucide-react';

async function forceDownload(url: string, filename?: string) {
  try {
    const res = await fetch(url, { credentials: 'same-origin' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename || url.split('/').pop() || 'download';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  } catch {
    // Fallback: open in new tab
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

const packs = [
  {
    audience: 'For orgs, councils, schools & community groups',
    title: 'Stakeholder Pack — Organisations',
    body: 'A guide for councils, schools, youth services and community organisations. Includes how to list opportunities, partnership info, and ways to promote youth engagement in your region.',
    href: '/resources/stakeholder-pack-organisations.pdf',
    cta: 'Download pack (PDF)',
  },
];

type Asset = {
  label: string;
  type: string;
  href: string;
  preview: string;
  fit: 'cover' | 'contain';
  bg: string;
  icon: typeof ImageIcon;
};

const assets: Asset[] = [
  {
    label: 'Social media tile — Light',
    type: 'PNG · 1080×1080',
    href: '/resources/assets/social-media-tile-light.png',
    preview: '/resources/assets/social-media-tile-light.png',
    fit: 'cover',
    bg: 'bg-neutral-100',
    icon: ImageIcon,
  },
  {
    label: 'Social media tile — Dark',
    type: 'PNG · 1080×1080',
    href: '/resources/assets/social-media-tile-dark.png',
    preview: '/resources/assets/social-media-tile-dark.png',
    fit: 'cover',
    bg: 'bg-brand-dark',
    icon: ImageIcon,
  },
  {
    label: 'Poster — Light',
    type: 'PDF · A4',
    href: '/resources/assets/poster-light.pdf',
    preview: '/resources/assets/poster-light-preview.jpg',
    fit: 'contain',
    bg: 'bg-neutral-100',
    icon: FileImage,
  },
  {
    label: 'Poster — Dark',
    type: 'PDF · A4',
    href: '/resources/assets/poster-dark.pdf',
    preview: '/resources/assets/poster-dark-preview.jpg',
    fit: 'contain',
    bg: 'bg-brand-dark',
    icon: FileImage,
  },
];

export default function ResourcesPage() {
  return (
    <>
      <SEO
        title="Resources — Stakeholder Packs & Assets | What's On Youth"
        description="Download stakeholder packs for young people and organisations, plus social media tiles and posters to help share What's On Youth across Victoria."
        ogUrl="https://www.whatsonyouth.org.au/resources"
        canonical="https://www.whatsonyouth.org.au/resources"
      />
      <Navbar />

      {/* Hero */}
      <section className="bg-brand-dark px-6 py-12 md:px-16 md:py-20">
        <div className="max-w-5xl mx-auto">
          <p className="font-body text-sm uppercase tracking-[0.12em] text-brand-coral mb-3">Resources</p>
          <h1 className="font-heading font-bold text-4xl md:text-5xl text-white leading-tight">
            Help us reach more young Victorians.
          </h1>
          <p className="font-body text-base md:text-lg text-brand-footer-text mt-4 max-w-2xl">
            Stakeholder packs and ready-to-use assets for sharing What's On Youth with your community.
          </p>
        </div>
      </section>

      {/* Stakeholder packs */}
      <section className="bg-white px-6 py-12 md:px-16 md:py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-8">Stakeholder packs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
            {packs.map((p) => (
              <div key={p.title} className="border border-neutral-200 rounded-2xl p-6 md:p-8 flex flex-col hover:border-brand-violet hover:shadow-lg transition-all">
                <p className="font-body text-xs uppercase tracking-[0.1em] text-brand-violet font-medium mb-3">{p.audience}</p>
                <h3 className="font-heading font-bold text-xl text-brand-dark mb-3">{p.title}</h3>
                <p className="font-body text-sm text-neutral-600 leading-relaxed flex-1">{p.body}</p>
                <button
                  type="button"
                  onClick={() => forceDownload(p.href)}
                  className="mt-6 inline-flex items-center justify-center gap-2 bg-brand-violet text-white font-body font-medium text-sm px-5 py-3 rounded-full hover:bg-brand-violet/90 transition-colors w-fit"
                >
                  <Download className="w-4 h-4" />
                  {p.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assets */}
      <section className="bg-neutral-50 px-6 py-12 md:px-16 md:py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-brand-dark mb-2">Assets</h2>
          <p className="font-body text-sm text-neutral-600 mb-8">Social media images and posters you can print or share.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {assets.map((a) => {
              const Icon = a.icon;
              return (
                <div
                  key={a.label}
                  className="bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col hover:border-brand-violet hover:shadow-md transition-all group"
                >
                  {/* Preview */}
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block ${a.bg} aspect-[4/3] relative overflow-hidden`}
                  >
                    <img
                      src={a.preview}
                      alt={`${a.label} preview`}
                      loading="lazy"
                      className={`absolute inset-0 w-full h-full ${a.fit === 'cover' ? 'object-cover' : 'object-contain p-3'}`}
                      onError={(e) => {
                        const img = e.currentTarget;
                        img.style.display = 'none';
                        const fb = img.nextElementSibling as HTMLElement | null;
                        if (fb) fb.style.display = 'flex';
                      }}
                    />
                    <div
                      className="absolute inset-0 hidden items-center justify-center text-brand-violet"
                    >
                      <Icon className="w-10 h-10" />
                    </div>
                  </a>

                  {/* Meta */}
                  <div className="p-4 flex flex-col gap-2 flex-1">
                    <div>
                      <p className="font-body font-medium text-sm text-brand-dark">{a.label}</p>
                      <p className="font-body text-xs text-neutral-500 mt-0.5">{a.type}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => forceDownload(a.href)}
                      className="font-body text-xs text-brand-violet inline-flex items-center gap-1 mt-auto hover:gap-2 transition-all bg-transparent border-0 p-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="font-body text-xs text-neutral-500 mt-8">
            Need something else? <a href="/contact" className="text-brand-violet underline">Get in touch</a> and we'll send it over.
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
