import { render, screen, fireEvent } from '@testing-library/react';
import Login from '../Login';
import API from '../../api';
import React from 'react';

// Mock API
jest.mock('../../api');

describe('Login Component', () => {
  test('calls API on submit', async () => {
    API.post.mockResolvedValue({ data: { access: 'fake_token' } });

    render(<Login />);

    fireEvent.change(screen.getByLabelText(/Username/i), { target: { value: 'testuser' } });
    fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: 'password' } });

    fireEvent.click(screen.getByRole('button', { name: /login/i }));

    expect(API.post).toHaveBeenCalledWith('login/', {
      username: 'testuser',
      password: 'password',
    });
  });
});
