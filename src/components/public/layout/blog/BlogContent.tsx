/**
 * BlogContent - Renders structured blog blocks from admin
 * Keeps layout controlled so dynamic content cannot break styles
 */

import type { BlogBlock } from '@/types/blog';

interface BlogContentProps {
  blocks: BlogBlock[];
}

export default function BlogContent ({ blocks }: BlogContentProps) {
  return (
    <div className="blog-content text-gray-500 leading-relaxed">
      {blocks.map((block, index) => {
        if (block.type === 'title') {
          return (
            <h2
              key={`title-${index}`}
              className="type-h3 text-gray-900 mt-8 mb-4 first:mt-0"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              {block.value}
            </h2>
          );
        }

        if (block.type === 'text') {
          return (
            <p key={`text-${index}`} className="mb-4 whitespace-pre-line">
              {block.value}
            </p>
          );
        }

        if (block.type === 'image') {
          return (
            <figure key={`image-${index}`} className="my-6 overflow-hidden rounded-2xl border border-(--line-soft)">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={block.value}
                alt=""
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </figure>
          );
        }

        return null;
      })}
    </div>
  );
}
