import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { Script } from 'node:vm'
import { portugueseOnce } from '../src/home/language.ts'
import { campaignQuery } from '../src/storeLink.ts'

const html = readFileSync('index.html', 'utf8')
const script = new Script(html.match(/<script id="entry-language">([\s\S]*?)<\/script>/)[1])

function enter({ languages, language, saved, blocked, search = '', hash = '' }) {
  let result = '/' + search + hash
  script.runInNewContext({
    navigator: { languages, language },
    localStorage: {
      getItem(key) {
        if (blocked) throw Error('Storage denied')
        return key === 'fachina.language' ? saved : null
      },
    },
    location: { pathname: '/', search, hash, replace(path) { result = new URL(path, 'https://fachina.com.br/').href } },
    history: { replaceState(_, __, path) { result = path } },
    URLSearchParams,
  })
  return result
}

test('only the first browser language counts, including regional Portuguese', () => {
  for (const primary of ['pt', 'pt-BR', 'pt-PT', 'PT-ao']) {
    assert.equal(enter({ languages: [primary, 'en'], language: 'en-US' }), '/')
  }
  for (const primary of ['en', 'es-AR', 'ja', 'fr-FR']) {
    assert.equal(enter({ languages: [primary, 'pt-BR'] }), 'https://fachina.com.br/en/')
  }
  assert.equal(enter({ languages: [], language: 'es' }), 'https://fachina.com.br/en/')
  assert.equal(enter({}), '/')
})

test('a valid manual preference wins and the explicit English page never redirects', () => {
  assert.equal(enter({ language: 'pt', saved: 'en' }), 'https://fachina.com.br/en/')
  assert.equal(enter({ language: 'en', saved: 'pt-BR' }), '/')
  assert.equal(enter({ language: 'es', saved: 'invalid' }), 'https://fachina.com.br/en/')
  assert.doesNotMatch(readFileSync('en/index.html', 'utf8'), /id="entry-language"/)
})

test('blocked storage still allows an explicit switch back to Portuguese', () => {
  const visit = { language: 'en', blocked: true }
  assert.equal(enter(visit), 'https://fachina.com.br/en/')
  assert.equal(enter({ ...visit, hash: portugueseOnce, search: '?x=1' }), '/?x=1')
})

test('the early redirect keeps section links and follows the App Store campaign allowlist', () => {
  for (const source of ['instagram', 'tiktok', 'unknown']) {
    for (const medium of ['organic', 'paid_social', 'unknown']) {
      const params = '?utm_medium=' + medium + '&utm_source=' + source + '&fbclid=discard'
      for (const search of [params, params + '&utm_source=tiktok', params + '&utm_medium=organic']) {
        const result = enter({ language: 'en', search, hash: '#planos' })
        assert.equal(result, 'https://fachina.com.br/en/' + campaignQuery(search) + '#planos')
      }
    }
  }
})
