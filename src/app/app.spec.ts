import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './app';
import { PROFILE } from './data/profile';
import { PROJECTS } from './data/projects';
import { SOCIAL_LINKS } from './data/social-links';

describe('Aman Kumar link hub', () => {
  beforeEach(async () => {
    document.documentElement.removeAttribute('data-theme');
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  function render(): HTMLElement {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the profile name, handle, badge and bio', () => {
    const element = render();

    expect(element.querySelector('h1')?.textContent).toContain(PROFILE.firstName);
    expect(element.querySelector('h1')?.textContent).toContain(PROFILE.lastName);
    expect(element.textContent).toContain(PROFILE.handle);
    expect(element.textContent).toContain(PROFILE.badge);
    expect(element.textContent).toContain(PROFILE.bio);
    expect(element.querySelector<HTMLImageElement>('.portrait__photo')?.getAttribute('src')).toBe(PROFILE.photo);
  });

  it('renders one card per configured social link', () => {
    const element = render();
    expect(element.querySelectorAll('app-social-card').length).toBe(SOCIAL_LINKS.length);
  });

  it('opens every external profile in a new tab, safely', () => {
    const element = render();
    const anchors = Array.from(element.querySelectorAll<HTMLAnchorElement>('a.card__hit'));

    const instagram = anchors.find((anchor) => anchor.href.includes('instagram.com'));
    expect(instagram?.getAttribute('target')).toBe('_blank');
    expect(instagram?.getAttribute('rel')).toBe('noopener noreferrer');

    const email = anchors.find((anchor) => anchor.href.startsWith('mailto:'));
    expect(email?.getAttribute('href')).toBe(`mailto:${PROFILE.email}`);
    expect(email?.getAttribute('target')).toBeNull();
  });

  it('renders a non-clickable placeholder when a profile URL is missing', () => {
    const element = render();
    const placeholder = element.querySelector('.social-card--placeholder');

    expect(placeholder).not.toBeNull();
    expect(placeholder?.querySelector('a')).toBeNull();
    expect(placeholder?.textContent).toContain('Link coming soon');
  });

  it('shows every configured project without inventing links', () => {
    const element = render();
    expect(element.querySelectorAll('app-project-card').length).toBe(PROJECTS.length);

    const projects = Array.from(element.querySelectorAll('.project'));
    for (const project of projects) {
      expect(project.querySelector('.project__name')?.textContent?.trim()).toBeTruthy();
      expect(project.querySelectorAll('.project__tags li').length).toBeGreaterThan(0);
    }

    expect(element.querySelectorAll('.project__link').length).toBe(0);
    expect(element.querySelectorAll('.project__soon').length).toBe(PROJECTS.length);
  });

  it('draws the Lucide UI icons and the official brand glyphs', () => {
    const element = render();

    expect(element.querySelectorAll('app-icon svg').length).toBeGreaterThan(4);
    expect(element.querySelectorAll('app-icon svg path').length).toBeGreaterThan(4);
    expect(element.querySelectorAll('app-brand-icon svg path').length).toBe(4);
  });

  it('keeps interactive elements un-nested and every image sourced', () => {
    const element = render();

    expect(element.querySelectorAll('a a, a button, button a').length).toBe(0);

    for (const image of Array.from(element.querySelectorAll('img'))) {
      expect(image.getAttribute('src')).toBeTruthy();
    }

    for (const anchor of Array.from(element.querySelectorAll('a'))) {
      expect(anchor.getAttribute('href')).toBeTruthy();
    }
  });

  it('prints the current year in the footer', () => {
    const element = render();
    expect(element.querySelector('.site-footer__legal')?.textContent).toContain(
      String(new Date().getFullYear()),
    );
  });

  it('switches between light and dark themes', () => {
    const element = render();
    const toggle = element.querySelector<HTMLButtonElement>('.theme-toggle');

    expect(document.documentElement.dataset['theme']).toBe('light');
    toggle?.click();
    expect(document.documentElement.dataset['theme']).toBe('dark');
    toggle?.click();
    expect(document.documentElement.dataset['theme']).toBe('light');
  });

  it('copies the email address and confirms it with a toast', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    element.querySelector<HTMLButtonElement>('.hero__actions .btn--primary')?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(writeText).toHaveBeenCalledWith(PROFILE.email);
    expect(element.querySelector('.toast__text')?.textContent).toContain('Email copied!');
  });
});
