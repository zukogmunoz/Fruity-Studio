import { readFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'

const projectId = 'fruitystudio-txlw3'
const firebaseConfigPath = join(homedir(), '.config/configstore/firebase-tools.json')

const firebaseConfig = JSON.parse(await readFile(firebaseConfigPath, 'utf8'))
const accessToken = firebaseConfig.tokens?.access_token

if (!accessToken) {
  throw new Error('Firebase CLI is not authenticated. Run npm run firebase:login.')
}

const { dictionaries } = await import('../lib/content.ts')

function toFirestoreValue(value) {
  if (value === null) return { nullValue: null }
  if (typeof value === 'string') return { stringValue: value }
  if (typeof value === 'boolean') return { booleanValue: value }
  if (typeof value === 'number') {
    return Number.isInteger(value) ? { integerValue: String(value) } : { doubleValue: value }
  }
  if (Array.isArray(value)) {
    return { arrayValue: { values: value.map(toFirestoreValue) } }
  }
  if (typeof value === 'object') {
    const fields = {}
    for (const [key, nestedValue] of Object.entries(value)) {
      if (nestedValue !== undefined && typeof nestedValue !== 'function') {
        fields[key] = toFirestoreValue(nestedValue)
      }
    }
    return { mapValue: { fields } }
  }
  return undefined
}

async function writeDocument(locale) {
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/site-content/${locale}`
  const fields = toFirestoreValue(dictionaries[locale]).mapValue.fields

  const response = await fetch(url, {
    method: 'PATCH',
    headers: {
      authorization: `Bearer ${accessToken}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({ fields }),
  })

  if (!response.ok) {
    throw new Error(`Firestore ${locale}: ${response.status} ${await response.text()}`)
  }

  console.log(`Created site-content/${locale}`)
}

await writeDocument('es')
await writeDocument('en')
