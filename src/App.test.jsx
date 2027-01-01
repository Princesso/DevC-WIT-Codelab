import { createRoot } from 'react-dom/client';
import { act } from 'react';
import axios from 'axios';
import App from './App';

vi.mock('axios');

it('renders without crashing', async () => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  vi.mocked(axios.get).mockResolvedValue({ data: [] });
  const div = document.createElement('div');
  document.body.appendChild(div);
  const root = createRoot(div);
  await act(async () => {
    root.render(<App />);
  });
  expect(div.querySelector('.App')).not.toBeNull();
  await act(async () => {
    root.unmount();
  });
  div.remove();
});
