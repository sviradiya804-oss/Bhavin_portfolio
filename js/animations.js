/**
 * animations.js — GSAP ScrollTrigger Animations
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {
  // Section headers - disabled for production stability
  // gsap.utils.toArray('.section-header').forEach((header) => {
  //   gsap.from(header, {
  //     scrollTrigger: { trigger: header, start: 'top 80%', toggleActions: 'play none none none' },
  //     y: 50,
  //     opacity: 0,
  //     duration: 0.9,
  //     ease: 'power3.out',
  //   });
  // });

  // Timeline items - disabled for production stability
  // gsap.utils.toArray('.timeline-item').forEach((item, i) => {
  //   gsap.from(item, {
  //     scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none none' },
  //     x: -50,
  //     opacity: 0,
  //     duration: 0.7,
  //     delay: i * 0.12,
  //     ease: 'power3.out',
  //   });
  // }); 
  
  // Skill tags stagger - removed to fix production visibility issue
  // gsap.utils.toArray('.skill-category').forEach((cat) => {
  //   const tags = cat.querySelectorAll('.skill-tag');
  //   gsap.from(tags, {
  //     scrollTrigger: { trigger: cat, start: 'top 80%', toggleActions: 'play none none none' },
  //     scale: 0,
  //     opacity: 0,
  //     duration: 0.35,
  //     stagger: 0.04,
  //     ease: 'back.out(1.7)',
  //   });
  // });

  // Project cards - disabled for production stability
  // gsap.utils.toArray('.project-card').forEach((card, i) => {
  //   gsap.from(card, {
  //     scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' },
  //     y: 60,
  //     opacity: 0,
  //     duration: 0.7,
  //     delay: i * 0.08,
  //     ease: 'power3.out',
  //   });
  // });

  // Scroll-reveal (IntersectionObserver)
  const revealEls = document.querySelectorAll('.reveal-up');
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('revealed'), idx * 80);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  revealEls.forEach((el) => obs.observe(el));
}
