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
  

  it('allows Users to type in the input field', async () => {
    const user = userEvent.setup();
    render( <EditMessageForm messageText='' modifyMessage={mockModifyMessage} /> );

    const input = screen.getByRole('textbox');
    await user.type(input, 'Enter text');

    expect(input).toHaveValue('Enter text');
    });

    it('submits the form with valid input', async () => {
    const user = userEvent.setup();
    render( <EditMessageForm messageText='' modifyMessage={mockModifyMessage} /> );
    
    const input = screen.getByRole('textbox');
    await user.type(input, 'Submit text');
    await user.keyboard('{Enter}'); //we have no button
    
    expect(mockModifyMessage).toHaveBeenCalledWith('Submit text');
    });
});