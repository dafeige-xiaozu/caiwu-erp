export function delay(ms: number = 300): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export function randomDelay(): Promise<void> {
  return delay(200 + Math.random() * 300)
}
