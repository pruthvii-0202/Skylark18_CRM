import { render, screen, fireEvent } from '@testing-library/react';
import LeadInterestTagger from './LeadInterestTagger';

test('renders LeadInterestTagger and saves tag', () => {
  render(<LeadInterestTagger leadId="1" initialInterestTag="warm" role="agent" />);
  fireEvent.change(screen.getByLabelText(/interest level/i), { target: { value: 'hot' } });
  fireEvent.click(screen.getByText(/save/i));
  expect(screen.getByText(/saving/i)).toBeInTheDocument();
});