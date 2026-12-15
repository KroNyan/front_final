import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import KitchenTimer from '../components/home/KitchenTimer.jsx'

const click = (name) => fireEvent.click(screen.getByRole('button', { name }))
const wait = (seconds) => act(() => vi.advanceTimersByTime(seconds * 1000))

describe('KitchenTimer', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('counts down and stops on pause', () => {
    render(<KitchenTimer />)
    expect(screen.getByRole('timer')).toHaveTextContent('05:00')

    click('Start')
    wait(10)
    click('Pause')
    wait(10)

    expect(screen.getByRole('timer')).toHaveTextContent('04:50')
  })

  it('tells when the time is up', () => {
    render(<KitchenTimer />)

    click('1 min')
    click('Start')
    wait(61)

    expect(screen.getByRole('status')).toHaveTextContent('Time is up!')
  })
})
