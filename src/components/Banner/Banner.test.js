import { render, screen } from '@testing-library/react';
import Banner from '.';

test('renders completion banner', async () => {
  render(<Banner />);

  const title = screen.getByText(/Counting Complete/i);

  expect(title).toBeInTheDocument();
});
