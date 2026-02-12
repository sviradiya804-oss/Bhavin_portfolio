/**
 * main.js — Entry point
 * Imports CSS modules, initializes JS modules, page load animation
 */

/* CSS Imports */
import '../css/base.css';
import '../css/layout.css';
import '../css/hero.css';
import '../css/about.css';
import '../css/skills.css';
import '../css/projects.css';
import '../css/experience.css';
import '../css/contact.css';
import '../css/animations.css';

/* JS Module imports */
import './scene.js';
import { initAnimations } from './animations.js';
import { initNavigation } from './navigation.js';
import { initInteractions } from './interactions.js';
import { initContact } from './contact.js';
import { gsap } from 'gsap';
import { allObjects } from './scene.js';

/* Initialize all modules */
initAnimations();
initNavigation();
initInteractions();
initContact();

/* Page load animation */
window.addEventListener('load', () => {
  document.body.style.opacity = '1';

  allObjects.forEach((obj, i) => {
    gsap.from(obj.mesh.position, {
      z: obj.mesh.position.z - 30,
      duration: 2,
      delay: i * 0.12,
      ease: 'power2.out',
    });
    gsap.from(obj.mesh.scale, {
      x: 0, y: 0, z: 0,
      duration: 1.5,
      delay: i * 0.12 + 0.2,
      ease: 'elastic.out(1, 0.6)',
    });
  });
});

