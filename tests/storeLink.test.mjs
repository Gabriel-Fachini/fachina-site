import assert from 'node:assert/strict'
import { test } from 'node:test'
import { appStoreLink, campaignQuery } from '../src/storeLink.ts'

const direct = 'https://apps.apple.com/app/id6840192076'

for (const [source, medium, token] of [
  ['instagram', 'paid_social', 'instagram_ads'],
  ['tiktok', 'paid_social', 'tiktok_ads'],
  ['instagram', 'organic', 'instagram_bio'],
  ['tiktok', 'organic', 'tiktok_bio'],
]) {
  test(`${source} / ${medium} selects the official Apple campaign`, () => {
    assert.equal(
      appStoreLink(`?utm_source=${source}&utm_medium=${medium}`),
      `https://apps.apple.com/app/apple-store/id6840192076?pt=129887027&ct=${token}&mt=8`,
    )
  })
}

test('unrelated query parameters cannot change the destination or be forwarded', () => {
  assert.equal(
    appStoreLink('?utm_medium=organic&ct=fake&pt=42&utm_source=tiktok&url=https://example.org&fbclid=123'),
    'https://apps.apple.com/app/apple-store/id6840192076?pt=129887027&ct=tiktok_bio&mt=8',
  )
})

test('direct, unsupported or incomplete traffic uses the plain App Store URL', () => {
  for (const search of [
    '',
    '?utm_source=instagram',
    '?utm_medium=organic',
    '?utm_source=&utm_medium=organic',
    '?utm_source=facebook&utm_medium=paid_social',
    '?utm_source=Instagram&utm_medium=organic',
    '?utm_source=tiktok&utm_medium=paid',
    '?utm_source=https://example.org&utm_medium=organic',
    '?utm_source=instagram&utm_medium=organic%26ct%3Dfake',
    '?redirect=https://example.org',
  ]) assert.equal(appStoreLink(search), direct, search)
})

test('duplicate campaign fields always fall back, even for identical or encoded keys', () => {
  for (const search of [
    '?utm_source=instagram&utm_source=tiktok&utm_medium=organic',
    '?utm_source=tiktok&utm_medium=organic&utm_medium=organic',
    '?utm_source=instagram&utm_medium=paid_social&utm%5Fsource=instagram',
  ]) assert.equal(appStoreLink(search), direct, search)
})

test('language and support links preserve only the approved pair, without click identifiers', () => {
  assert.equal(campaignQuery('?fbclid=abc&utm_medium=organic&utm_source=instagram&next=https://example.org'), '?utm_source=instagram&utm_medium=organic')
  assert.equal(campaignQuery('?utm_source=instagram&utm_medium=paid_social&utm_medium=organic'), '')
  assert.equal(campaignQuery('?utm_source=facebook&utm_medium=paid_social'), '')
})
