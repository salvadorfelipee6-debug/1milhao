import { test } from 'node:test'
import assert from 'node:assert/strict'
import { creatorInput, creatorLinkInput } from '../src/lib/creators/validation'
import { canAccessPaidProfile } from '../src/lib/creators/access'

const profile = { handle: 'creator_1', displayName: 'Criadora', niche: 'beleza', primaryPlatform: 'other', isUgcCreator: 'yes', bio: '', city: '', followers: '', avatarUrl: '', tiktokUrl: 'https://www.tiktok.com/@criadora', youtubeUrl: '', websiteUrl: '', portfolioUrl: 'https://example.com/portfolio' }
test('perfil de creator aceita TikTok sem atribuir Instagram', () => {
  const result = creatorInput.safeParse(profile)
  assert.equal(result.success, true)
  if (result.success) assert.equal(result.data.primaryPlatform, 'other')
})
test('link de edição não substitui e-mail verificado nem desbloqueia perfil suspenso', () => {
  assert.equal(canAccessPaidProfile('Creator@Example.com', ['creator@example.com'], 'active'), true)
  assert.equal(canAccessPaidProfile('creator@example.com', ['outra@example.com'], 'active'), false)
  assert.equal(canAccessPaidProfile(null, ['creator@example.com'], 'active'), false)
  assert.equal(canAccessPaidProfile('creator@example.com', ['creator@example.com'], 'suspended'), false)
})
test('perfil rejeita links inseguros e endereços inválidos', () => {
  assert.equal(creatorInput.safeParse({ ...profile, portfolioUrl: 'javascript:alert(1)' }).success, false)
  assert.equal(creatorInput.safeParse({ ...profile, tiktokUrl: 'http://example.com' }).success, false)
  assert.equal(creatorInput.safeParse({ ...profile, handle: '../perfil' }).success, false)
  assert.equal(creatorLinkInput.safeParse({ label: 'Contato', url: 'javascript:alert(1)' }).success, false)
  assert.equal(creatorLinkInput.safeParse({ label: 'Contato', url: 'https://example.com/' }).success, true)
})
