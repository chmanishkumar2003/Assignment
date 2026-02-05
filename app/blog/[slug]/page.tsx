'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    number: 1,
    title: 'Blog Post One',
    slug: 'blog-post-one',
    date: 'May 17, 2029',
    image: '/images/download.jpeg',
    content: `It all begins with an idea. Maybe you want to launch a business. Maybe you want to turn a hobby into something more. Or maybe you have a creative project to share with the world. Whatever it is, the way you tell your story online can make all the difference.

Don’t worry about sounding professional. Sound like you. There are over 1.5 billion websites out there, but your story is what’s going to separate this one from the rest.

Be clear, be confident and don’t overthink it. The beauty of your story is that it’s going to continue to evolve.`,
  },
  {
    number: 2,
    title: 'Blog Post Two',
    slug: 'blog-post-two',
    date: 'May 17, 2029',
    image: '/images/2.webp',
    content: `It all begins with an idea. Maybe you want to launch a business. Maybe you want to turn a hobby into something more. Or maybe you have a creative project to share with the world. Whatever it is, the way you tell your story online can make all the difference.

Don’t worry about sounding professional. Sound like you. There are over 1.5 billion websites out there, but your story is what’s going to separate this one from the rest.

Be clear, be confident and don’t overthink it. The beauty of your story is that it’s going to continue to evolve.`,
  },
  {
    number: 3,
    title: 'Blog Post Three',
    slug: 'blog-post-three',
    date: 'May 17, 2029',
    image: '/images/image.png',
    content: `It all begins with an idea. Maybe you want to launch a business. Maybe you want to turn a hobby into something more. Or maybe you have a creative project to share with the world. Whatever it is, the way you tell your story online can make all the difference.

Don’t worry about sounding professional. Sound like you. There are over 1.5 billion websites out there, but your story is what’s going to separate this one from the rest.

Be clear, be confident and don’t overthink it. The beauty of your story is that it’s going to continue to evolve.`,
  },
  {
    number: 4,
    title: 'Blog Post Four',
    slug: 'blog-post-four',
    date: 'May 17, 2029',
    image: '/images/3.jpg',
    content: `It all begins with an idea. Maybe you want to launch a business. Maybe you want to turn a hobby into something more. Or maybe you have a creative project to share with the world. Whatever it is, the way you tell your story online can make all the difference.

Don’t worry about sounding professional. Sound like you. There are over 1.5 billion websites out there, but your story is what’s going to separate this one from the rest.

Be clear, be confident and don’t overthink it. The beauty of your story is that it’s going to continue to evolve.`,
  },
];

export default function BlogDetailPage() {
  const { slug } = useParams();

  const index = blogPosts.findIndex(post => post.slug === slug);
  const post = blogPosts[index];

  const prevPost = blogPosts[index - 1];
  const nextPost = blogPosts[index + 1];

  if (!post) return null;

  return (
    <div className="bg-[#ece8df] min-h-screen">

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#ece8df]/90 backdrop-blur border-b border-foreground/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/blog"
            className="group flex items-center gap-2 text-[#2f3b1f] text-sm font-medium transition-all duration-300 hover:opacity-80"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Blog
          </Link>

          <Link href="/" className="text-lg font-semibold text-[#2f3b1f]">
            Lilac
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-3xl mx-auto py-28 px-6 animate-fade-in-up">

        {/* Date */}
        <p className="text-xs tracking-widest uppercase text-foreground/60 mb-6 text-center">
          {post.date}
        </p>

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-semibold text-[#2f3b1f] mb-12 text-center">
          {post.title}
        </h1>

        {/* Body */}
        <div className="text-lg leading-relaxed text-foreground/80 space-y-8">
          {post.content.split('\n\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Prev / Next */}
        <div className="border-t border-foreground/20 pt-14 mt-20 flex justify-between items-center">

          {prevPost ? (
            <Link
              href={`/blog/${prevPost.slug}`}
              className="group flex items-center gap-2 text-[#2f3b1f] text-lg font-medium transition-all duration-500 hover:opacity-80"
            >
              <span className="transition-transform duration-500 group-hover:-translate-x-1">
                ←
              </span>
              Blog {prevPost.number}
            </Link>
          ) : <span />}

          {nextPost && (
            <Link
              href={`/blog/${nextPost.slug}`}
              className="group flex items-center gap-2 text-[#2f3b1f] text-lg font-medium transition-all duration-500 hover:opacity-80"
            >
              Blog {nextPost.number}
              <span className="transition-transform duration-500 group-hover:translate-x-1">
                →
              </span>
            </Link>
          )}

        </div>
      </div>
    </div>
  );
}
