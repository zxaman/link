/**
 * ---------------------------------------------------------------------------
 * PROFILE CONFIG — edit this file to update the hero.
 * ---------------------------------------------------------------------------
 * Every string here is rendered on the page, so there is no need to touch the
 * component templates to personalise the site.
 */
export interface Profile {
  name: string;
  /** Split out so the last name can be highlighted in the poster heading. */
  firstName: string;
  lastName: string;
  handle: string;
  bio: string;
  badge: string;
  availability: string;
  location: string;
  email: string;
  /** Swap this file in `public/images/` to change the photo. */
  photo: string;
  photoAlt: string;
}

export const PROFILE: Profile = {
  name: 'Aman Kumar',
  firstName: 'Aman',
  lastName: 'Kumar',
  handle: '@_.amankumar909',
  bio: 'Just a human exploring the internet, building things, and connecting with people.',
  badge: 'Welcome to my corner of the internet!',
  availability: 'Open to collabs',
  location: 'India',
  email: 'amankumardk1@gmail.com',
  photo: 'images/aman-profile.jpg',
  photoAlt: 'Aman Kumar smiling at Cloud Community Day',
};
