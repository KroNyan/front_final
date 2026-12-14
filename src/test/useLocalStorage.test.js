import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns the initial value when nothing is saved', () => {
    const { result } = renderHook(() => useLocalStorage('test', 'start'))

    expect(result.current[0]).toBe('start')
  })

  it('reads a saved value', () => {
    localStorage.setItem('test', JSON.stringify('saved'))

    const { result } = renderHook(() => useLocalStorage('test', 'start'))

    expect(result.current[0]).toBe('saved')
  })

  it('saves a new value to localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test', 'start'))

    act(() => result.current[1]('changed'))

    expect(result.current[0]).toBe('changed')
    expect(JSON.parse(localStorage.getItem('test'))).toBe('changed')
  })

  it('uses the initial value when the saved JSON is broken', () => {
    localStorage.setItem('test', '{broken')

    const { result } = renderHook(() => useLocalStorage('test', 'start'))

    expect(result.current[0]).toBe('start')
  })
})
