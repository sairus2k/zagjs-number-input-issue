import '@vitest/browser/context'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import App from './App'

test('should handle typing a long number and display it correctly', async () => {
  const user = userEvent.setup()

  render(<App />)

  const input = screen.getByRole('spinbutton')
  const longNumber = '123456789'

  await user.clear(input)
  await user.type(input, longNumber)

  await expect.element(input).toHaveValue(longNumber)
})
