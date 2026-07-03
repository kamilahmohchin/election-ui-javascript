import { render, screen } from '@testing-library/react';
import Scorecard from '.';

const results = {
  isComplete: false,
  results: [{party: 'Giraffe Party', candidateId: 2, candidateName: 'Lord Buckethead', votes: '9900'}]
}

test('renders results', async () => {
  render(<Scorecard results={results} />);

  const partyHeading = screen.getByRole('columnheader', { name: /Party/i });
  const candidateHeading = screen.getByText(/Candidate/i);
  const votesHeading = screen.getByText(/Votes/i);

  const party = screen.getByText(/Giraffe Party/i);
  const candidate = screen.getByText(/Lord Buckethead/i);
  const votes = screen.getByText(/9900/i);

  expect(partyHeading).toBeInTheDocument();
  expect(candidateHeading).toBeInTheDocument();
  expect(votesHeading).toBeInTheDocument();

  expect(party).toBeInTheDocument();
  expect(candidate).toBeInTheDocument();
  expect(votes).toBeInTheDocument();
});

test('renders No Results if there are no results', async () => {
  render(<Scorecard />);
  const noResultsMessage = screen.getByText(/No results/i);
  expect(noResultsMessage).toBeInTheDocument();
});

