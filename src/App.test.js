import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import App from './App';
import { execFileSync } from 'child_process';
import { certificates, getShoeTestTotals, projects } from './data/portfolioData';

test('renders portfolio app', () => {
  render(<App />);
  // App renders without crashing
  expect(document.body).toBeInTheDocument();
});

test('shoe test matrix adds up to 114 images with 106 correct', () => {
  expect(getShoeTestTotals()).toEqual({ total: 114, correct: 106 });
});

// Git is the reference because Windows ignores letter case and the Linux server does not
test('every project and certificate image exists in Git with the same letter case', () => {
  const tracked = new Set(
    execFileSync(
      'git',
      // Includes new files that are not committed yet
      ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', 'public'],
      { encoding: 'utf8' }
    ).split('\0')
  );
  const images = [
    ...projects.flatMap(({ thumb, gallery }) => [
      ...(thumb ? [thumb] : []),
      ...gallery.flatMap((set) => set.images),
    ]),
    ...certificates.flatMap(({ image }) => [`/certificates/${image}`, `/thumbs/certificates/${image}`]),
  ].map((path) => `public${path}`);

  expect(images.length).toBeGreaterThan(certificates.length);
  expect(images.filter((path) => !tracked.has(path))).toEqual([]);
});
