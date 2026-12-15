import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useFetch } from '../hooks/useFetch.js'

describe('useFetch', () => {
  it('goes from loading to data', async () => {
    const fetcher = vi.fn().mockResolvedValue(['Soup'])
    const { result } = renderHook(() => useFetch(fetcher))

    expect(result.current.loading).toBe(true)

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.data).toEqual(['Soup'])
    expect(result.current.error).toBeNull()
  })

  it('returns the error and can try again', async () => {
    const fetcher = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValue('ok')
    const { result } = renderHook(() => useFetch(fetcher))
    await waitFor(() => expect(result.current.error?.message).toBe('offline'))

    act(() => result.current.reload())

    await waitFor(() => expect(result.current.data).toBe('ok'))
    expect(result.current.error).toBeNull()
  })
})
