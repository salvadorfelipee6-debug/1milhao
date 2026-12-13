import { test } from 'node:test'
import assert from 'node:assert/strict'
import { creatorInput, creatorLinkInput, creatorCollections } from '../src/lib/creators/validation'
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

test('portfólio exige título e HTTPS sem credenciais, e formatos exigem preço ou condição', () => {
  const form = new FormData()
  form.set('portfolioLabel0', 'Teste autoral de produto')
  form.set('portfolioUrl0', 'https://example.com/video')
  form.set('rateDeliverable0', 'Vídeo vertical de 30 segundos')
  form.set('ratePrice0', 'A combinar conforme uso')
  assert.equal(creatorCollections(form).success, true)
  form.set('portfolioUrl0', 'https://login:senha@example.com/video')
  assert.equal(creatorCollections(form).success, false)
  form.set('portfolioUrl0', 'javascript:alert(1)')
  assert.equal(creatorCollections(form).success, false)
  form.set('portfolioUrl0', '')
  assert.equal(creatorCollections(form).success, false)
  form.set('portfolioUrl0', 'https://example.com/video')
  form.set('ratePrice0', '')
  assert.equal(creatorCollections(form).success, false)
})
