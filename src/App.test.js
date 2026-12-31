import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import App from './App';
import { getShoeTestTotals } from './data/portfolioData';

test('renders portfolio app', () => {
  render(<App />);
  // App renders without crashing
  expect(document.body).toBeInTheDocument();
});

test('shoe test matrix adds up to 114 images with 106 correct', () => {
  expect(getShoeTestTotals()).toEqual({ total: 114, correct: 106 });
});
