'use client'

import { useState, useCallback } from 'react'

interface MutationResult<T, V> {
  mutate: (variables: V) => Promise<T | null>
  data: T | null
  isLoading: boolean
  error: Error | null
  isSuccess: boolean
}

export function useMockMutation<T, V = void>(
  mutationFn: (variables: V) => Promise<T>,
  options?: {
    onSuccess?: (data: T) => void
    onError?: (error: Error) => void
  }
): MutationResult<T, V> {
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)

  const mutate = useCallback(async (variables: V): Promise<T | null> => {
    setIsLoading(true)
    setError(null)
    setIsSuccess(false)
    try {
      const result = await mutationFn(variables)
      setData(result)
      setIsSuccess(true)
      options?.onSuccess?.(result)
      return result
    } catch (err) {
      const e = err instanceof Error ? err : new Error('Unknown error')
      setError(e)
      options?.onError?.(e)
      return null
    } finally {
      setIsLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mutationFn])

  return { mutate, data, isLoading, error, isSuccess }
}
