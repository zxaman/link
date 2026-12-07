import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './app';
import { SocialCardComponent } from './components/social-links/social-card.component';
import { PROFILE } from './data/profile';
import { PROJECTS } from './data/projects';
import { SOCIAL_LINKS, SocialLink } from './data/social-links';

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

    const discord = anchors.find((anchor) => anchor.href.includes('discord.com'));
    expect(discord?.getAttribute('href')).toBe('https://discord.com/users/1072361984344985650');
    expect(discord?.getAttribute('target')).toBe('_blank');

    const email = anchors.find((anchor) => anchor.href.startsWith('mailto:'));
    expect(email?.getAttribute('href')).toBe(`mailto:${PROFILE.email}`);
    expect(email?.getAttribute('target')).toBeNull();
  });

  it('renders the X profile with a low-activity hint', () => {
    const element = render();
    const cards = Array.from(element.querySelectorAll('.social-card'));
    const xCard = cards.find((card) => card.textContent?.includes('@AMANKUM73320481'));
    const xLink = xCard?.querySelector<HTMLAnchorElement>('a.card__hit');

    expect(xLink?.getAttribute('href')).toBe('https://x.com/AMANKUM73320481');
    expect(xLink?.getAttribute('target')).toBe('_blank');
    expect(xCard?.querySelector('.card__status')?.textContent).toContain('rarely active');
  });

  it('renders a non-clickable placeholder when a profile URL is missing', () => {
    // The live config has a URL for every platform now, so this behaviour is
    // covered against the card component directly with a URL-less stub.
    const stub: SocialLink = {
      id: 'stub',
      platform: 'x',
      label: 'Placeholder',
      handle: '@pending',
      description: 'No URL yet.',
      url: null,
      accent: 'lime',
      kind: 'Social',
    };

    const fixture = TestBed.createComponent(SocialCardComponent);
    fixture.componentRef.setInput('link', stub);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.social-card--placeholder')).not.toBeNull();
    expect(element.querySelector('a')).toBeNull();
    expect(element.textContent).toContain('Link coming soon');
  });

  it('renders every configured project with a working repository link', () => {
    const element = render();
    expect(element.querySelectorAll('app-project-card').length).toBe(PROJECTS.length);

    for (const card of Array.from(element.querySelectorAll('.project'))) {
      expect(card.querySelector('.project__name')?.textContent?.trim()).toBeTruthy();
      expect(card.querySelectorAll('.project__tags li').length).toBeGreaterThan(0);
    }

    const repoLinks = Array.from(element.querySelectorAll<HTMLAnchorElement>('.project__link'));
    expect(repoLinks.length).toBe(PROJECTS.length);

    for (const link of repoLinks) {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    }

    for (const project of PROJECTS) {
      expect(repoLinks.some((link) => link.getAttribute('href') === project.repoUrl)).toBe(true);
    }

    expect(element.querySelectorAll('.project__soon').length).toBe(0);
  });

  it('keeps every project tagline within the 20-character brief', () => {
    for (const project of PROJECTS) {
      expect(project.description.length, project.name).toBeLessThanOrEqual(20);
    }
  });

  it('flags the project that is still in development', () => {
    const element = render();
    const flags = Array.from(element.querySelectorAll('.project__flag')).map((flag) =>
      flag.textContent?.trim(),
    );

    expect(flags).toContain('in development');
  });

  it('draws the Lucide UI icons and the official brand glyphs', () => {
    const element = render();

    expect(element.querySelectorAll('app-icon svg').length).toBeGreaterThan(4);
    expect(element.querySelectorAll('app-icon svg path').length).toBeGreaterThan(4);
    // one brand glyph per non-email social card, plus one per project repository
    expect(element.querySelectorAll('.social-card app-brand-icon svg path').length).toBe(5);
    expect(element.querySelectorAll('.project app-brand-icon svg path').length).toBe(
      PROJECTS.filter((project) => project.repoUrl).length,
    );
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

  it('scrolls back to the top from the footer', () => {
    const element = render();
    const scrollTo = vi.fn();
    Object.defineProperty(window, 'scrollTo', { value: scrollTo, configurable: true });

    element.querySelector<HTMLAnchorElement>('.site-footer__top')?.click();

    expect(scrollTo).toHaveBeenCalledTimes(1);
    expect(scrollTo.mock.calls[0]?.[0]).toMatchObject({ top: 0, left: 0 });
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
