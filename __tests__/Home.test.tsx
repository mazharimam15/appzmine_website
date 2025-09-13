import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from '@/app/page';

// Mock child components
jest.mock('@/components/home/hero-section', () => () => <div data-testid="hero-section"></div>);
jest.mock('@/components/home/services-section', () => () => <div data-testid="services-section"></div>);
jest.mock('@/components/home/stats-section', () => () => <div data-testid="stats-section"></div>);
jest.mock('@/components/home/technology-stack', () => () => <div data-testid="tech-stack-section"></div>);
jest.mock('@/components/home/why-choose-us-section', () => () => <div data-testid="why-choose-us-section"></div>);
jest.mock('@/components/home/hiring-section', () => () => <div data-testid="hiring-section"></div>);
jest.mock('@/components/home/process-section', () => () => <div data-testid="process-section"></div>);
jest.mock('@/components/home/assistance-section', () => () => <div data-testid="assistance-section"></div>);
jest.mock('@/components/services/faq-section', () => () => <div data-testid="faq-section"></div>);


describe('Home page', () => {
  it('renders all main sections', () => {
    render(<Home />);
    
    expect(screen.getByTestId('hero-section')).toBeInTheDocument();
    expect(screen.getByTestId('services-section')).toBeInTheDocument();
    expect(screen.getByTestId('stats-section')).toBeInTheDocument();
    expect(screen.getByTestId('tech-stack-section')).toBeInTheDocument();
    expect(screen.getByTestId('why-choose-us-section')).toBeInTheDocument();
    expect(screen.getByTestId('hiring-section')).toBeInTheDocument();
    expect(screen.getByTestId('process-section')).toBeInTheDocument();
    expect(screen.getByTestId('assistance-section')).toBeInTheDocument();
    expect(screen.getByTestId('faq-section')).toBeInTheDocument();
  });
});
