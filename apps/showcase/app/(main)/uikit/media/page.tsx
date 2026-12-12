'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from '@nack/theme-next-pelagic';
import { ProductService } from '@/demo/service/ProductService';
import { PhotoService } from '@/demo/service/PhotoService';
import type { Demo } from '@/types/demo';

const MediaDemo = () => {
  const [products, setProducts] = useState<Demo.Product[]>([]);
  const [photos, setPhotos] = useState<Demo.Photo[]>([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    ProductService.getProductsSmall().then((d) => setProducts(d.slice(0, 6)));
    PhotoService.getImages().then(setPhotos);
  }, []);

  const visibleProducts = products.slice(activeSlide, activeSlide + 3);

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Carousel</CardTitle>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" disabled={activeSlide === 0} onClick={() => setActiveSlide((s) => Math.max(0, s - 1))}>
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              disabled={activeSlide + 3 >= products.length}
              onClick={() => setActiveSlide((s) => Math.min(products.length - 3, s + 1))}
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {visibleProducts.map((p) => (
              <div key={p.id} className="rounded-xl border p-4 text-center">
                <img src={`/demo/images/product/${p.image}`} alt={p.name} className="mx-auto mb-3 h-36 w-full rounded-lg object-cover" />
                <h4 className="font-semibold">{p.name}</h4>
                <p className="mt-1 text-sm font-bold text-primary">${p.price}</p>
                <Badge variant="secondary" className="mt-2">{p.inventoryStatus}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Galleria</CardTitle></CardHeader>
        <CardContent>
          {photos.length > 0 && (
            <div className="flex flex-col items-center gap-4">
              <img
                src={photos[activePhoto]?.itemImageSrc}
                alt={photos[activePhoto]?.alt}
                className="max-h-96 w-full max-w-2xl rounded-xl object-cover shadow-md"
              />
              <div className="flex flex-wrap justify-center gap-2">
                {photos.slice(0, 6).map((photo, idx) => (
                  <button
                    key={photo.itemImageSrc}
                    type="button"
                    onClick={() => setActivePhoto(idx)}
                    className={`overflow-hidden rounded-md border-2 transition-all cursor-pointer ${
                      idx === activePhoto ? 'border-primary scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={photo.thumbnailImageSrc} alt={photo.alt} className="h-14 w-20 object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default MediaDemo;
