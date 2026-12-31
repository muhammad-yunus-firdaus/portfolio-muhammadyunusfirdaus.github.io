import '@testing-library/jest-dom';
import { execFileSync } from 'child_process';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import ProjectMedia from './components/ProjectMedia';
import { LanguageProvider } from './context/LanguageContext';
import { certificates, featuredProject, profilePhoto, projects, workExperience } from './data/portfolioData';

beforeEach(() => localStorage.clear());

test('renders every section in order', () => {
  const { container } = render(<App />);
  expect([...container.querySelectorAll('main > section')].map(({ id }) => id)).toEqual([
    'home',
    'about',
    'projects',
    'experience',
    'skills',
    'certificates',
    'contact',
  ]);
});

test('the certificate filter and the show all button change the list', () => {
  const { container } = render(<App />);
  const count = () => container.querySelectorAll('#certificates li').length;
  expect(count()).toBe(8);
  fireEvent.click(screen.getByRole('button', { name: `Tampilkan semua (${certificates.length})` }));
  expect(count()).toBe(certificates.length);
  fireEvent.click(screen.getByRole('button', { name: 'Kursus' }));
  expect(count()).toBe(certificates.filter(({ category }) => category === 'course').length);
});

test('the demo video loads only after a click', () => {
  const { container } = render(
    <LanguageProvider>
      <ProjectMedia video="/demo.mp4" poster="/poster.webp" illustration={featuredProject.illustration} />
    </LanguageProvider>
  );
  expect(container.querySelector('video')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: /Lihat demo/ }));
  const video = container.querySelector('video');
  expect(video).toHaveAttribute('src', '/demo.mp4');
  expect(video).toHaveAttribute('controls');
  expect(video).toHaveAttribute('playsinline');
  expect(video.muted).toBe(true);
});

// Git is the reference because Windows ignores letter case and the Linux server does not
test('every image and video exists in Git with the same letter case', () => {
  const tracked = new Set(
    execFileSync(
      'git',
      // Includes new files that are not committed yet
      ['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', 'public'],
      { encoding: 'utf8' }
    ).split('\0')
  );
  const { video, poster, illustration } = featuredProject;
  const files = [
    profilePhoto,
    ...Object.values(illustration),
    ...[video, poster].filter(Boolean),
    ...projects.flatMap(({ thumb, gallery }) => [
      thumb,
      ...gallery.flatMap(({ images }) => images.map(({ src }) => src)),
    ]),
    ...workExperience.flatMap(({ photos = [] }) => photos.flatMap(({ images }) => images)),
    ...certificates.flatMap(({ image }) => [`/certificates/${image}`, `/thumbs/certificates/${image}`]),
  ].map((path) => `public${path}`);

  expect(files.length).toBeGreaterThan(certificates.length);
  expect(files.filter((path) => !tracked.has(path))).toEqual([]);
});
