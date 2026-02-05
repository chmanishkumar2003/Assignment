'use client';

import { useScrollAnimation, useParallax } from '@/hooks/use-scroll-animation';
import { ArrowRight, Mail } from 'lucide-react';
import Link from 'next/link';

export default function BlogPage() {
  const heroRef = useScrollAnimation();
  const postsRef = useScrollAnimation();
  const newsletterRef = useScrollAnimation();

const blogPosts = [
  {
    title: 'Blog Post One',
    slug: 'blog-post-one',
    date: 'May 17, 2029',
    image: '/images/download.jpeg',
    content: 'Full content of blog post one goes here...',
  },
  {
    title: 'Blog Post Two',
    slug: 'blog-post-two',
    date: 'May 17, 2029',
    image: '/images/2.webp',
    content: 'Full content of blog post two goes here...',
  },
  {
    title: 'Blog Post Three',
    slug: 'blog-post-three',
    date: 'May 17, 2029',
    image: '/images/image.png',
    content: 'Full content of blog post three goes here...',
  },
  {
    title: 'Blog Post Four',
    slug: 'blog-post-four',
    date: 'May 17, 2029',
    image: '/images/3.jpg',
    content: 'Full content of blog post four goes here...',
  },
];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
 <nav className="sticky top-0 z-50 bg-[#f3efe8]/90 backdrop-blur border-b border-foreground/10">
  <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-4 flex justify-between items-center">
    
    <a href="/" className="text-2xl font-semibold text-primary">
      Lilac
    </a>

    <div className="hidden md:flex gap-8">
      <a
        href="/blog"
        className="text-foreground/80 hover:text-primary transition-colors text-sm uppercase tracking-wide"
      >
        Blog
      </a>
      <a
        href="/contact"
        className="text-foreground/80 hover:text-primary transition-colors text-sm uppercase tracking-wide"
      >
        Contact
      </a>
    </div>

  </div>
</nav>


      {/* ================= HERO SECTION ================= */}
<section
  ref={heroRef.ref}
  className={`py-24 px-4 sm:px-6 lg:px-8 bg-[#f6f2eb] transition-all duration-1000 ${
    heroRef.isVisible
      ? 'opacity-100 translate-y-0'
      : 'opacity-0 translate-y-12'
  }`}
>
  <div className="max-w-7xl mx-auto">
    <div className="grid md:grid-cols-2 gap-16 items-center">
      
      {/* Left Image */}
      <div className="order-2 md:order-1">
        <ParallaxImage
          src="/images/th.webp"
          alt="Lilac blog header"
          className="rounded-3xl w-full object-cover h-[32rem] shadow-xl"
        />
      </div>

      {/* Right Content */}
      <div className="order-1 md:order-2">
        <h1 className="text-5xl sm:text-6xl font-semibold text-foreground mb-6 leading-tight">
          The Lilac Blog
        </h1>
        <p className="text-lg text-foreground/70 leading-relaxed mb-4 max-w-xl">
          A gentle space where I share thoughts on healing, growth, and
          reconnecting with yourself.
        </p>
        <p className="text-lg text-foreground/70 leading-relaxed">
          I’m glad you’re here.
        </p>
      </div>

    </div>
  </div>
</section>

{/* ================= BLOG POSTS GRID ================= */}
<section
  ref={postsRef.ref}
  className={`py-28 px-4 sm:px-6 lg:px-8 bg-[#faf8f4] transition-all duration-1000 ${
    postsRef.isVisible
      ? 'opacity-100 translate-y-0'
      : 'opacity-0 translate-y-12'
  }`}
>
  <div className="max-w-7xl mx-auto">
    <div className="grid md:grid-cols-2 gap-12">
      {blogPosts.map((post, idx) => (
        <BlogCard key={idx} post={post} delay={idx} />
      ))}
    </div>
  </div>
</section>

{/* ================= NEWSLETTER SECTION ================= */}
<section
  ref={newsletterRef.ref}
  className={`py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent transition-all duration-1000 ${
    newsletterRef.isVisible
      ? 'opacity-100 translate-y-0'
      : 'opacity-0 translate-y-12'
  }`}
>
  <div className="max-w-2xl mx-auto">
    <div className="border border-foreground/20 rounded-2xl p-12 text-center bg-white/60 backdrop-blur">
      
      <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
        Subscribe
      </h2>

      <p className="text-foreground/70 mb-10 leading-relaxed">
        Receive thoughtful reflections and updates delivered gently to your inbox.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="email"
          placeholder="Email address"
          className="flex-1 px-6 py-3 bg-white text-foreground placeholder:text-foreground/50 rounded-xl border border-foreground/20 focus:outline-none focus:border-primary transition-colors"
        />
        <button className="px-8 py-3 bg-primary text-primary-foreground font-medium rounded-xl transition-all duration-500 hover:bg-primary/90 hover:shadow-lg">
          Sign up
        </button>
      </div>

      <p className="text-sm text-foreground/60">
        Your privacy is respected. No spam ever.
      </p>

    </div>
  </div>
</section>


      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <h3 className="font-bold text-xl mb-6">Contact</h3>
              <p className="mb-3 opacity-90">Lilac Template</p>
              <p className="mb-3 opacity-90">123 Example Road</p>
              <p className="mb-8 opacity-90">Minneapolis, MN</p>
              <a
                href="mailto:email@example.com"
                className="hover:text-primary transition-colors block mb-3"
              >
                email@example.com
              </a>
              <a href="tel:(555) 555-5555" className="hover:text-primary transition-colors">
                (555) 555-5555
              </a>
            </div>

            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="font-bold text-xl mb-6">Hours</h3>
              <p className="mb-3 opacity-90">Monday – Friday</p>
              <p className="opacity-90">10am – 6pm</p>
            </div>

            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <h3 className="font-bold text-xl mb-6">Find</h3>
              <nav className="space-y-3">
                <a href="/" className="block hover:text-primary transition-colors opacity-90">
                  Home
                </a>
                <a href="/contact" className="block hover:text-primary transition-colors opacity-90">
                  Contact
                </a>
                <a href="/blog" className="block hover:text-primary transition-colors opacity-90">
                  Blog
                </a>
              </nav>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-10 text-sm text-primary-foreground/70">
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
              <div className="flex flex-wrap gap-6">
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy & Cookies Policy
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  Good Faith Estimate
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  Website Terms & Conditions
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  Disclaimer
                </a>
              </div>
            </div>
            <p className="text-center md:text-left opacity-75">
              Website Template Credits: Go Bloom Creative
            </p>
            <p className="text-center md:text-left mt-2 opacity-75">
              All Rights Reserved © 2024 Your Business Name Here, LLC.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function BlogCard({ post, delay }: { post: any; delay: number }) {
  const { ref, isVisible } = useScrollAnimation();
  const imageRef = useParallax();

  return (
    <div
      ref={ref}
      className={`group transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${delay * 100}ms` }}
    >
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
        <div className="relative h-64 overflow-hidden bg-muted">
          <img
            ref={imageRef.ref}
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            style={{
              transform: `translateY(${imageRef.offset}px)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="p-6">
          <p className="text-sm text-foreground/60 mb-3 font-medium">
            {post.date}
          </p>

          <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
            {post.title}
          </h3>

          {/* Read More → Blog Detail Page */}
          <Link
            href={`/blog/${post.slug}`}
            className="text-primary hover:text-primary/80 transition-colors font-medium flex items-center gap-2 group/link"
          >
            Read More
            <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function ParallaxImage({ src, alt, className }: { src: string; alt: string; className: string }) {
  const { ref, offset } = useParallax();

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      className={className}
      style={{
        transform: `translateY(${offset}px)`,
      }}
    />
  );
}
