// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders quartzblock title', () => {
    render(<App />);
    const titleElement = screen.getByText(/quartzblock/i);
    expect(titleElement).toBeInTheDocument();
});
