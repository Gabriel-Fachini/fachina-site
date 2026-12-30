import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = path => readFileSync(new URL('../src/' + path, import.meta.url), 'utf8')
const policy = read('legal/privacidade.tsx')
const faq = read('legal/suporte.tsx')
const landing = read('home/Memories.tsx')

test('both languages distinguish optional direct measurement from Apple attribution and site analytics', () => {
  const [pt, en] = policy.split('english: (')
  for (const section of [pt, en]) {
    for (const term of ['1.2.2', 'Meta', 'TikTok', 'Google Analytics', 'Apple', '35', 'IP']) {
      assert.ok(section.includes(term), term)
    }
    assert.match(section, /https:\/\/www\.facebook\.com\/privacy\/policy\//)
    assert.match(section, /https:\/\/www\.tiktok\.com\/legal\//)
  }
  assert.match(pt, /segunda opção começa desligada/)
  assert.match(pt, /permitir o rastreamento no iOS/)
  assert.match(pt, /não autoriza o rastreamento/)
  assert.match(en, /second setting is off by default/)
  assert.match(en, /allow tracking in iOS/)
  assert.match(en, /not give permission to track/)
})

test('the FAQ and landing page preserve on-device processing without overclaiming', () => {
  assert.match(landing, /analisa as fotos no seu iPhone/)
  assert.match(landing, /analyzes your photos on your iPhone/)
  assert.match(faq, /arquivos, localização nem dados da galeria/)
  assert.match(faq, /filenames, locations or library details/)
  assert.match(faq, /permissão de rastreamento do iOS/)
  assert.match(faq, /iOS tracking permission/)
  assert.doesNotMatch(landing + faq + policy, /zero analytics|no tracking|sem rastreamento|nenhum dado é coletado|no data collected/i)
})
