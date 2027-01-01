import { render, screen, cleanup } from '@testing-library/react';
import axios from 'axios';
import App from './App';

vi.mock('axios', () => ({
  default: {
    get: vi.fn(),
    isCancel: vi.fn(() => false),
  },
}));

const users = [
  { id: 1, username: 'Bret', phone: '1-770-736-8031', company: { name: 'Romaguera-Crona' } },
  { id: 2, username: 'Antonette', phone: '010-692-6593', company: { name: 'Deckow-Crist' } },
];

beforeEach(() => {
  vi.clearAllMocks();
  axios.get.mockResolvedValue({ data: users });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('renders without crashing', async () => {
  const { container } = render(<App />);
  await screen.findByText(/Bret/);
  expect(container.querySelector('.App')).not.toBeNull();
});

it('shows a loading message while users are being fetched', () => {
  axios.get.mockReturnValue(new Promise(() => {}));
  render(<App />);
  expect(screen.getByRole('status').textContent).toBe('Loading users...');
});

it('renders a card for each user returned by the API', async () => {
  const { container } = render(<App />);
  await screen.findByText(/Bret/);

  expect(axios.get).toHaveBeenCalledWith(
    'https://jsonplaceholder.typicode.com/users',
    { signal: expect.any(AbortSignal) },
  );
  const cards = container.querySelectorAll('.card-container');
  expect(cards).toHaveLength(2);
  users.forEach((user, index) => {
    expect(cards[index].textContent).toContain(user.username);
    expect(cards[index].textContent).toContain(user.phone);
    expect(cards[index].textContent).toContain(user.company.name);
    expect(cards[index].querySelector('img').getAttribute('src')).toBe(
      'https://robohash.org/' + user.username,
    );
  });
});

it('shows an error message when the request fails', async () => {
  axios.get.mockRejectedValue(new Error('Network Error'));
  render(<App />);
  expect((await screen.findByRole('alert')).textContent).toContain('Could not load users.');
});

it('shows a message when there are no users', async () => {
  axios.get.mockResolvedValue({ data: [] });
  render(<App />);
  expect(await screen.findByText('No users found.')).not.toBeNull();
});

it('aborts the pending request when unmounted', () => {
  axios.get.mockReturnValue(new Promise(() => {}));
  const { unmount } = render(<App />);
  const signal = axios.get.mock.calls[0][1].signal;
  expect(signal.aborted).toBe(false);
  unmount();
  expect(signal.aborted).toBe(true);
});

it('renders cards without React key warnings', async () => {
  const error = vi.spyOn(console, 'error').mockImplementation(() => {});
  render(<App />);
  await screen.findByText(/Bret/);
  expect(error).not.toHaveBeenCalled();
});
