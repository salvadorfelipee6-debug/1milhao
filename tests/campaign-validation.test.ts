import { test } from 'node:test'
import assert from 'node:assert/strict'
import { applicationInput, brandInput, campaignInput } from '../src/lib/campaigns/validation'

const campaign = {
  title: 'Criadores para campanha de beleza',
  description: 'Precisamos de criadores para apresentar nossa linha de produtos.',
  deliverables: 'Dois vídeos verticais de 30 segundos.',
  usageRights: 'Uso orgânico por três meses no Instagram.',
  compensationType: 'paid', compensation: 'R$ 500 por vídeo', platforms: 'Instagram e TikTok', deadline: '2030-02-28',
}

test('campanha completa informa entregas, remuneração e direitos', () => {
  assert.equal(campaignInput.safeParse(campaign).success, true)
  assert.equal(campaignInput.safeParse({ ...campaign, usageRights: '' }).success, false)
  assert.equal(campaignInput.safeParse({ ...campaign, compensationType: 'other' }).success, false)
})
test('datas impossíveis e textos vazios são recusados', () => {
  assert.equal(campaignInput.safeParse({ ...campaign, deadline: '2030-02-30' }).success, false)
  assert.equal(campaignInput.safeParse({ ...campaign, title: '   ' }).success, false)
})
test('empresa e candidatura exigem dados e identificadores válidos', () => {
  assert.equal(brandInput.safeParse({ companyName: 'AB', segment: 'Moda', contactName: 'Ana' }).success, true)
  assert.equal(applicationInput.safeParse({ campaignId: 'not-a-uuid', blockId: 'not-a-uuid', message: 'Conteúdo suficiente para candidatura' }).success, false)
  assert.equal(applicationInput.safeParse({ campaignId: 'dfec19cb-c72a-41e6-b4ac-2fe9667577cd', blockId: '3c0bb38f-f5d4-451f-8023-70898e99fb4e', message: 'curta' }).success, false)
})
