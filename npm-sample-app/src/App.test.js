import { render, screen } from '@testing-library/react';
import App from './App';
import ExotelCRMWebSDK from 'exotel-ip-calling-crm-websdk';

// Keep SDK initialization local: this test must never register a real phone.
jest.mock('exotel-ip-calling-crm-websdk', () => jest.fn());

beforeEach(() => {
  ExotelCRMWebSDK.mockImplementation(() => ({ Initialize: jest.fn().mockResolvedValue({}) }));
});

test('renders the phone interface while waiting for registration', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Exotel Web Phone Sample Interface' })).toBeInTheDocument();
  expect(screen.getByText('Waiting for device to register')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Dial' })).not.toBeInTheDocument();
});
