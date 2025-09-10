import { render, screen, waitFor } from '@testing-library/react';
import ProductList from '../ProductList';
import API from '../../api';
import React from 'react';

// Mock API
jest.mock('../../api');

describe('ProductList Component', () => {
  test('renders product list from API', async () => {
    API.get.mockResolvedValue({
      data: [
        { id: 1, name: 'Test Product 1', price: 100 },
        { id: 2, name: 'Test Product 2', price: 200 },
      ],
    });

    render(<ProductList />);

    // Wait for products to load
    await waitFor(() => {
      expect(screen.getByText('Test Product 1')).toBeInTheDocument();
      expect(screen.getByText('Test Product 2')).toBeInTheDocument();
    });
  });
});
