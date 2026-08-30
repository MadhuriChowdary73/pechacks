/* frontend/src/pages/LandingPage.tsx */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Target } from 'lucide-react';
import './LandingPage.css';

interface HeroSlide {
  id: number;
  heading: React.ReactNode;
  description: React.ReactNode;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    heading: (
      <>
        Turn your financial goals into<br />
        a plan you can actually<br />
        follow.
      </>
    ),
    description: (
      <>
        Check the feasibility of your dreams, calculate what you need to save,<br className="d-none d-md-block" />
        and build a personalized roadmap to financial freedom.
      </>
    ),
  },
  {
    id: 2,
    heading: (
      <>
        Know exactly what to save,<br />
        month by month, with<br />
        zero guesswork.
      </>
    ),
    description: (
      <>
        Automated capacity checks verify your true cash flow against inflation<br className="d-none d-md-block" />
        so your life milestones stay achievable and on track.
      </>
    ),
  },
  {
    id: 3,
    heading: (
      <>
        Protect your milestones<br />
        with intelligent emergency<br />
        guardrails.
      </>
    ),
    description: (
      <>
        Simulate life scenarios, prioritize ranked goals, and invest with<br className="d-none d-md-block" />
        confidence using clear, actionable recommendations.
      </>
    ),
  },
];

export const LandingPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Auto-advance slide every 5.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[currentSlideIndex];

  return (
    <div className="landing-page">
      {/* Top Navigation */}
      <header className="landing-header">
        <div className="landing-header-container">
          <Link to="/" className="landing-brand">
            <Target size={32} className="brand-icon" />
            <span>FinPilot</span>
          </Link>

          <div className="landing-header-actions">
            <Link
              to={isAuthenticated ? "/dashboard" : "/signup"}
              className="landing-getstarted-btn"
            >
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* Centered Hero Section with Dynamic Slideshow Transition */}
      <main className="landing-hero-container">
        <div key={currentSlide.id} className="landing-hero-content hero-slide-animated">
          <h1 className="landing-hero-heading">
            {currentSlide.heading}
          </h1>

          <p className="landing-hero-description">
            {currentSlide.description}
          </p>
        </div>

        {/* Minimal Slide Indicator Dots */}
        <div className="hero-slide-dots">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              className={`hero-dot-btn ${idx === currentSlideIndex ? 'active' : ''}`}
              onClick={() => setCurrentSlideIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </main>
    </div>
  );
};
