import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import ProfileMostWageredGames from './ProfileMostWageredGames';
import { useScrollOverflow } from '@rush88/hooks';

jest.mock('@rush88/hooks');

const mockedUseScrollOverflow = useScrollOverflow as jest.Mock;

const gamesMock = [
  {
    id: '1',
    name: 'Book of Dead',
    image: '/game1.png',
  },
  {
    id: '2',
    name: 'Starburst',
    image: '/game2.png',
  },
];

describe('ProfileMostWageredGames', () => {
  beforeEach(() => {
    mockedUseScrollOverflow.mockReturnValue({
      scrollRef: { current: null },
      canScrollLeft: false,
      canScrollRight: false,
    });
  });

  it('renders games names', () => {
    render(<ProfileMostWageredGames games={gamesMock} />);

    expect(screen.getByText('Book of Dead')).toBeInTheDocument();
    expect(screen.getByText('Starburst')).toBeInTheDocument();
  });

  it('renders correct number of images', () => {
    render(<ProfileMostWageredGames games={gamesMock} />);

    const images = screen.getAllByRole('img');
    expect(images).toHaveLength(2);
  });
});
