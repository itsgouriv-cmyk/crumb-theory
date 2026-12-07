import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { motion } from 'motion/react';
import { GALLERY_ITEMS } from '../data/galleryAndFaqs';
import { GALLERY_CONTENT } from '../data/siteContent';
import type { GalleryItem } from '../types/bakery';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedItem]);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#FAF6F0] border-b border-[#E3D8CA]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-12 border-b border-[#E3D8CA]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6D5547] mb-2">
              {GALLERY_CONTENT.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#2C1E16] tracking-tight">
              {GALLERY_CONTENT.heading}
            </h2>
          </div>
          <p className="text-sm text-[#6D5547] max-w-sm leading-relaxed">
            {GALLERY_CONTENT.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedItem(item)}
              className={`group relative overflow-hidden bg-[#F2EAE0] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B56E2E] ${item.aspectClass}`}
            >
              <ResilientImage
                src={item.image}
                fallbackSrc={item.fallbackImage}
                alt={item.title}
                fallbackTitle={item.title}
                className={`w-full h-full object-cover ${item.imageFocus || 'object-center'} group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D120C]/85 via-[#1D120C]/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-250 flex items-end p-6">
                <div>
                  <p className="font-display text-lg font-semibold text-[#FAF6F0]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#E9D7C2] mt-1 max-w-md leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 bg-[#1D120C]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-[#FAF6F0] max-w-4xl w-full overflow-hidden border border-[#E3D8CA] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[16/10] w-full bg-[#F2EAE0]">
              <ResilientImage
                src={selectedItem.image}
                fallbackSrc={selectedItem.fallbackImage}
                alt={selectedItem.title}
                fallbackTitle={selectedItem.title}
                className={`w-full h-full object-cover ${selectedItem.imageFocus || 'object-center'}`}
              />
            </div>
            <div className="p-6 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#2C1E16]">
                  {selectedItem.title}
                </h3>
                <p className="text-sm text-[#6D5547] mt-1 leading-relaxed">
                  {selectedItem.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close gallery preview"
                className="w-10 h-10 flex items-center justify-center text-[#6D5547] hover:bg-[#F2EAE0] hover:text-[#2C1E16] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
