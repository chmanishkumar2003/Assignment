'use client';

import { useState, useEffect } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useScrollAnimation, useParallax } from '@/hooks/use-scroll-animation';

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: 'Do you take insurance?',
      answer: 'Please contact us to discuss insurance options and what we can offer.',
    },
    {
      question: 'What are your rates?',
      answer: 'Our rates are competitive and we offer flexible payment options. Contact us for detailed pricing information.',
    },
    {
      question: 'Do you have any openings?',
      answer: "We're accepting new clients. Get in touch to schedule your first consultation.",
    },
  ];

  return (
  <div className="bg-[#f3efe8] min-h-screen">
      {/* Navigation */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur shadow-sm border-b border-border'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">Lilac</div>
          <div className="hidden md:flex gap-8">
            <a
              href="/blog"
              className="text-foreground hover:text-primary transition-colors font-medium text-sm uppercase tracking-wide"
            >
              Blog
            </a>
            <a
              href="/contact"
              className="text-foreground hover:text-primary transition-colors font-medium text-sm uppercase tracking-wide"
            >
              Contact
            </a>
          </div>
          <div className="md:hidden">
            <button className="text-primary font-semibold">Menu</button>
          </div>
        </div>
      </nav>
{/* Hero Section */}
<section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#f3efe8] via-[#f6f2eb] to-[#ede7dc]">
  
  {/* Soft background accents */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-24 right-32 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
    <div className="absolute bottom-24 left-32 w-72 h-72 bg-secondary/10 rounded-full blur-3xl"></div>
  </div>

  <div className="relative max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-10 py-28">
    <div className="grid md:grid-cols-2 gap-16 items-center">
      
      {/* Left Content */}
      <div className="animate-slide-left">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold text-foreground mb-8 leading-tight">
          Live your life
          <br />
          <span className="text-primary">in full bloom</span>
        </h1>

        <p className="text-xl text-foreground/70 mb-4 font-light">
          Therapy for Adults in Minneapolis, MN
        </p>

        <p className="text-lg text-foreground/60 mb-12 leading-relaxed max-w-xl">
          Discover a path to healing and personal growth through compassionate,
          evidence-based therapy in a calm and supportive space.
        </p>

        <a
          href="/contact"
          className="inline-flex items-center justify-center px-9 py-4 bg-primary text-primary-foreground font-medium rounded-xl transition-all duration-500 hover:bg-primary/90 hover:shadow-xl group"
        >
          Get in touch
          <ArrowRight className="ml-3 w-5 h-5 transition-transform duration-500 group-hover:translate-x-1" />
        </a>
      </div>

      {/* Right Image */}
      <div className="animate-slide-right hidden md:block">
        <div className="relative max-w-xl ml-auto">
          <div className="absolute -inset-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-2xl opacity-60"></div>
          <img
            src="/images/4.jpg"
            alt="Wellness and self-care"
            className="relative rounded-3xl w-full h-[32rem] object-cover shadow-2xl"
          />
        </div>
      </div>

    </div>
  </div>
</section>


      {/* Intro Section */}
      <IntroSection />


      {/* Specialties Section */}
      <SpecialtiesSection />

      {/* Challenges Section */}
      <ChallengesSection />

      {/* About Section */}
      <AboutSection />

      {/* FAQs Section */}
      <FAQsSection openFaq={openFaq} toggleFaq={toggleFaq} faqs={faqs} />

      {/* Professional Background Section */}
      <ProfessionalSection />

      {/* Final CTA Section */}
      <FinalCTASection />

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            {/* Contact Info */}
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

            {/* Hours */}
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="font-bold text-xl mb-6">Hours</h3>
              <p className="mb-3 opacity-90">Monday – Friday</p>
              <p className="opacity-90">10am – 6pm</p>
            </div>

            {/* Navigation */}
            <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <h3 className="font-bold text-xl mb-6">Navigation</h3>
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

          {/* Footer Bottom */}
          <div className="border-t border-primary-foreground/20 pt-10 text-sm text-primary-foreground/70">
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
              <div className="flex flex-wrap gap-6">
                <a href="#" className="hover:text-primary transition-colors">
                  Privacy & Cookies
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  Good Faith Estimate
                </a>
                <a href="#" className="hover:text-primary transition-colors">
                  Terms & Conditions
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

function AboutSection() {
  const ref = useScrollAnimation();
  const img1Ref = useParallax();
  const img2Ref = useParallax();

  return (
    <section
      ref={ref.ref}
      className={`py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 transition-all duration-1000 ${
        ref.isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-5xl font-bold text-foreground mb-6 leading-tight">
              Hi, I'm Lilac.
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed mb-8">
              I'm committed to providing a safe and supportive environment where we can explore your thoughts, feelings, and behaviors. With empathy and guidance, we'll work together to navigate the challenges life throws your way.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed mb-10">
              My approach is centered on building trust, fostering growth, and creating lasting change that helps you thrive.
            </p>
            <a href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:scale-105 group">
              Let's chat
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right Images */}
      <div>
       <div className="relative h-[28rem]">
    
    {/* Top Image */}
    <img
      ref={img1Ref.ref}
      src="/images/men.jpeg"
      alt="Therapy session"
      className="absolute top-0 right-0 w-[70%] h-[18rem] object-cover rounded-3xl shadow-xl transition-transform duration-700 ease-out"
      style={{
        transform: `translateY(${img1Ref.offset}px)`,
      }}
    />

    {/* Bottom Image */}
    <img
      ref={img2Ref.ref}
      src="/images/brain.png"
      alt="Wellness and mental health"
      className="absolute bottom-0 left-0 w-[65%] h-[16rem] object-cover rounded-3xl shadow-xl transition-transform duration-700 ease-out"
      style={{
        transform: `translateY(${img2Ref.offset}px)`,
      }}
    />

  </div>
      </div>

        </div>
      </div>
    </section>
  );
}

function ChallengesSection() {
  const ref = useScrollAnimation();
  const imageRef = useParallax();

  const challenges = [
    'Persistent feelings of sadness or hopelessness',
    'Trouble focusing or making decisions',
    'Difficulty maintaining relationships',
    'Feeling constantly exhausted or unmotivated',
    'A pervasive sense of being overwhelmed',
  ];

  return (
    <section
      ref={ref.ref}
      className={`py-32 px-6 sm:px-8 lg:px-10 bg-[#f6f2eb] transition-all duration-[1200ms] ${
        ref.isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          
          {/* Left Image */}
          <div className="order-2 md:order-1 relative">
            <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl opacity-40"></div>
            <img
              ref={imageRef.ref}
              src="/images/yoga.jpg"
              alt="Support and healing"
              className="relative rounded-3xl w-full h-[32rem] object-cover shadow-xl transition-transform duration-700 ease-out"
              style={{
                transform: `translateY(${imageRef.offset}px)`,
              }}
            />
          </div>

          {/* Right Content */}
          <div className="order-1 md:order-2">
            <h2 className="text-4xl sm:text-5xl font-semibold text-foreground mb-6 leading-tight">
              You don’t have to do this
              <br />
              <span className="text-primary">all alone.</span>
            </h2>

            <p className="text-lg text-foreground/70 mb-10 max-w-xl leading-relaxed">
              If you’re experiencing any of the following, support is available
              and healing is possible.
            </p>

            <div className="space-y-5 mb-14">
              {challenges.map((challenge, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary-foreground text-sm font-semibold">✓</span>
                  </div>
                  <p className="text-lg text-foreground/80 leading-relaxed">
                    {challenge}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="/contact"
              className="inline-flex items-center justify-center px-9 py-4 bg-primary text-primary-foreground font-medium rounded-xl transition-all duration-500 hover:bg-primary/90 hover:shadow-xl group"
            >
              Work with me
              <ArrowRight className="ml-3 w-5 h-5 transition-transform duration-500 group-hover:translate-x-1" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

function SpecialtiesSection() {
  const ref = useScrollAnimation();

  const specialties = [
    {
      title: 'Self-Esteem',
      description:
        "Building a strong sense of self-worth is key to living a fulfilling life. Together, we’ll gently strengthen confidence and self-compassion.",
      image: '/images/3.jpg',
    },
    {
      title: 'Relationships',
      description:
        "Relationships can feel complicated and overwhelming. Therapy offers a supportive space to build healthier, more meaningful connections.",
      image: '/images/rel.jpg',
    },
    {
      title: 'Burnout',
      description:
        "When work and life feel exhausting, it’s time to pause. We’ll explore ways to restore balance, energy, and clarity.",
      image: '/images/download.jpeg',
    },
  ];

  return (
    <section
      ref={ref.ref}
      className={`py-32 px-6 sm:px-8 lg:px-10 bg-[#f6f2eb] transition-all duration-[1200ms] ${
        ref.isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-semibold text-foreground mb-6">
            My Specialties
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Thoughtful, personalized approaches designed to support your growth and well-being.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {specialties.map((specialty, idx) => (
            <SpecialtyCard key={idx} specialty={specialty} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SpecialtyCard({
  specialty,
  idx,
}: {
  specialty: any;
  idx: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  const imageRef = useParallax();

  return (
    <div
      ref={ref}
      className={`group bg-white rounded-3xl overflow-hidden shadow-md transition-all duration-[1200ms] ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${idx * 150}ms` }}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-muted">
        <img
          ref={imageRef.ref}
          src={specialty.image}
          alt={specialty.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          style={{
            transform: `translateY(${imageRef.offset}px)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      {/* Content */}
      <div className="p-10">
        <h3 className="text-2xl font-semibold text-primary mb-4">
          {specialty.title}
        </h3>
        <p className="text-foreground/70 leading-relaxed">
          {specialty.description}
        </p>
      </div>
    </div>
  );
}

function FAQsSection({ openFaq, toggleFaq, faqs }: any) {
  const ref = useScrollAnimation();

  return (
    <section
      ref={ref.ref}
      className={`py-32 px-6 sm:px-8 lg:px-10 bg-[#f6f2eb] transition-all duration-[1200ms] ${
        ref.isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="max-w-4xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-semibold text-foreground mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Answers to common questions about starting therapy and working together.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-6">
          {faqs.map((faq: any, idx: number) => {
            const faqRef = useScrollAnimation();

            return (
              <div
                key={idx}
                ref={faqRef.ref}
                className={`bg-white border border-border/70 rounded-2xl overflow-hidden transition-all duration-[1200ms] ${
                  faqRef.isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-12'
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-8 py-7 text-left flex justify-between items-center hover:bg-muted/20 transition-colors"
                >
                  <span className="text-lg font-medium text-foreground">
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`w-6 h-6 text-primary transition-transform duration-500 ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openFaq === idx && (
                  <div className="px-8 py-7 bg-muted/20 border-t border-border/60 animate-slide-down">
                    <p className="text-foreground/70 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}


function ProfessionalSection() {
  const ref = useScrollAnimation();

  const items = ['Education', 'Licensure', 'Certifications'];

  return (
    <section
      ref={ref.ref}
      className={`py-32 px-6 sm:px-8 lg:px-10 bg-[#f6f2eb] transition-all duration-[1200ms] ${
        ref.isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-semibold text-foreground mb-6">
            Professional Background
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Education, licensure, and professional training.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {items.map((category, idx) => {
            const cardRef = useScrollAnimation();

            return (
              <div
                key={idx}
                ref={cardRef.ref}
                className={`bg-white p-10 rounded-3xl shadow-sm transition-all duration-[1200ms] ${
                  cardRef.isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-12'
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <h3 className="text-2xl font-semibold text-primary mb-6">
                  {category}
                </h3>

                <div className="h-32 bg-[#f6f2eb] rounded-2xl flex items-center justify-center">
                  <p className="text-foreground/60 text-center">
                    Details coming soon
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}


function FinalCTASection() {
  const ref = useScrollAnimation();

  return (
    <section
      ref={ref.ref}
      className={`py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary via-primary to-primary/95 text-primary-foreground relative overflow-hidden transition-all duration-1000 ${
        ref.isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <h2 className="text-6xl font-bold mb-6">Get started today.</h2>
        <p className="text-xl mb-6 opacity-95">
          Ready to take the first step towards a happier, healthier you?
        </p>
        <p className="text-lg mb-12 opacity-90">
          Contact me to book your first session. I look forward to starting this therapeutic journey with you.
        </p>
        <a href="/contact" className="inline-flex items-center justify-center px-10 py-5 bg-primary-foreground text-primary font-semibold rounded-lg hover:bg-primary-foreground/90 transition-all duration-300 hover:shadow-lg hover:scale-105 group">
          Get in touch
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}

function IntroSection() {
  const ref = useScrollAnimation();
  const imageRef = useParallax();

  return (
    <section
      ref={ref.ref}
      className={`py-32 px-6 sm:px-8 lg:px-10 bg-[#f6f2eb] transition-all duration-[1200ms] ${
        ref.isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          
          {/* Left Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-semibold text-foreground mb-10 leading-tight">
              Live a fulfilling life.
            </h2>

            <p className="text-lg text-foreground/70 leading-relaxed mb-6 max-w-xl">
              Life can feel overwhelming—especially when you’re trying to balance
              your personal and professional worlds.
            </p>

            <p className="text-lg text-foreground/70 leading-relaxed max-w-xl">
              You don’t have to face it alone. Therapy is a collaborative,
              compassionate space to slow down, reflect, and reconnect with
              yourself.
            </p>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl opacity-40"></div>
            <img
              ref={imageRef.ref}
              src="https://images.pexels.com/photos/4546121/pexels-photo-4546121.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Peaceful moment"
              className="relative rounded-3xl w-full h-[30rem] object-cover shadow-xl transition-transform duration-700 ease-out"
              style={{
                transform: `translateY(${imageRef.offset}px)`,
              }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
