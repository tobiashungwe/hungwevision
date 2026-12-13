import sanityClient from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

// Read-only client. The "production" dataset is public, so no token is needed
// to read it. Never put a Sanity token in a REACT_APP_* variable: everything
// prefixed like that is compiled into the public JavaScript bundle.
// The project ID is not a secret (it is visible in every request the site makes).
export const client = sanityClient({
  projectId: process.env.REACT_APP_SANITY_PROJECT_ID || 'wosrrhn2',
  dataset: 'production',
  apiVersion: '2022-02-01',
  useCdn: true,
});

const builder = imageUrlBuilder(client);

export const urlFor = (source) => builder.image(source);
