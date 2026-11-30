import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import EditMessageForm from './EditMessageForm';

describe('EditMessageForm', () => {
  const mockMessage = 'Unit Testing';
  const mockModifyMessage = vi.fn();

  it('renders the form for editing a message correctly', () => {
    render( <EditMessageForm
        messageText={mockMessage}
        modifyMessage={mockModifyMessage} />
    );
    expect(screen.getByRole('textbox')).toHaveValue('Unit Testing');
  });
  // more to come
});