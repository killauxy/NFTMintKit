// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders NFTMintKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/NFTMintKit/i);
    expect(titleElement).toBeInTheDocument();
});
