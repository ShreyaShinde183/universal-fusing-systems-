'use client';

import { useState } from 'react';

interface ProductGalleryProps {
  images: string[];
  name: string;
  altText?: string;
}

export function ProductGallery({ images, name, altText }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="space-y-4">
      <div className="aspect-[4/4] w-full rounded-2xl border border-slate-200 bg-white p-6 flex items-center justify-center shadow-sm">
        <img
          src={images[selected]}
          alt={altText || `${name} view ${selected + 1}`}
          width={520}
          height={520}
          fetchPriority="high"
          className="max-h-[430px] w-auto object-contain"
        />
      </div>

      {images.length > 1 && (
        <div className="flex flex-wrap gap-3">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setSelected(idx)}
              className={`rounded-xl border p-2 bg-white transition-all ${
                selected === idx
                  ? 'border-royal ring-2 ring-royal/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
              aria-label={`View ${name} image ${idx + 1}`}
            >
              <img
                src={src}
                alt={`${name} thumbnail ${idx + 1}`}
                width={72}
                height={72}
                className="h-16 w-16 object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
