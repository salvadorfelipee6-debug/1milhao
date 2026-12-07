export function paymentMatches(expectedAmount: string, actualAmount: number | null | undefined, currency: string | null | undefined) {
  const expectedCents = Math.round(Number(expectedAmount) * 100)
  return Number.isSafeInteger(expectedCents) && expectedCents > 0 &&
    typeof actualAmount === 'number' && Number.isFinite(actualAmount) &&
    Math.round(actualAmount * 100) === expectedCents && currency?.toUpperCase() === 'BRL'
}
