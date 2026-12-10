import nock from 'nock'
import { mockCrowdinClient } from 'payload-crowdin-sync'
import { pluginConfig } from '../../helpers/plugin-config'
import { nockCreateSourceTranslationFiles } from '../../helpers/nock'
import { initPayloadInt } from '../../helpers/initPayloadInt'
import type { Payload } from 'payload'
import type { Field } from 'payload'
import type { CrowdinArticleDirectory } from '../../../payload-types'

let payload: Payload

/**
 * Virtual fields on localized documents.
 *
 * Payload 2 had no `virtual` option, so these used beforeChange to
 * drop values before the write. They now set `virtual: true`. The
 * Sync checkboxes still have to work as save-time triggers: tick,
 * save in a target locale, translations come in, nothing is stored.
 */
const pluginOptions = pluginConfig()
const mockClient = mockCrowdinClient(pluginOptions)
const fileId = 1079

const findNamedField = (fields: Field[], name: string): Field | undefined => {
  for (const field of fields) {
    if ('name' in field && field.name === name) {
      return field
    }
    if (field.type === 'tabs') {
      for (const tab of field.tabs) {
        const nested = findNamedField(tab.fields, name)
        if (nested) {
          return nested
        }
      }
    }
    if ('fields' in field && Array.isArray(field.fields)) {
      const nested = findNamedField(field.fields, name)
      if (nested) {
        return nested
      }
    }
  }
  return undefined
}

const rawLocalizedPost = async (id: string) => {
  const model = (payload.db as { collections: Record<string, { findById: (id: string) => { lean: () => Promise<Record<string, unknown> | null> }; schema: { path: (name: string) => unknown } }> }).collections[
    'localized-posts'
  ]
  return model.findById(id).lean()
}

const nockFileTranslation = (targetLanguageId: string, body: Record<string, string>) =>
  nock('https://api.crowdin.com')
    .post(`/api/v2/projects/${pluginOptions.projectId}/translations/builds/files/${fileId}`, {
      targetLanguageId,
    })
    .reply(
      200,
      mockClient.buildProjectFileTranslation({
        url: `https://api.crowdin.com/api/v2/projects/${pluginOptions.projectId}/translations/builds/${fileId}/download?targetLanguageId=${targetLanguageId}`,
      }),
    )
    .get(`/api/v2/projects/${pluginOptions.projectId}/translations/builds/${fileId}/download`)
    .query({
      targetLanguageId,
    })
    .reply(200, body)

describe('Virtual fields', () => {
  beforeAll(async () => {
    const initialized = await initPayloadInt()
    ;({ payload } = initialized as {
      payload: Payload
    })
  })
  afterEach(() => {
    if (!nock.isDone()) {
      throw new Error(`Not all nock interceptors were used: ${JSON.stringify(nock.pendingMocks())}`)
    }
    nock.cleanAll()
  })
  afterAll(async () => {
    if (typeof payload.db.destroy === 'function') {
      await payload.db.destroy()
    }
  })

  describe('Payload config after sanitize', () => {
    it('keeps virtual: true and editable checkboxes on the live collection', () => {
      const fields = payload.collections['localized-posts'].config.fields
      const syncTranslations = findNamedField(fields, 'syncTranslations') as Field & {
        virtual?: boolean
        admin?: { readOnly?: boolean }
      }
      const syncAllTranslations = findNamedField(fields, 'syncAllTranslations') as Field & {
        virtual?: boolean
        admin?: { readOnly?: boolean }
      }
      const crowdinArticleDirectory = findNamedField(fields, 'crowdinArticleDirectory') as Field & {
        virtual?: boolean
      }

      expect(syncTranslations?.virtual).toBe(true)
      expect(syncAllTranslations?.virtual).toBe(true)
      expect(crowdinArticleDirectory?.virtual).toBe(true)
      expect(syncTranslations?.admin?.readOnly).toBe(false)
      expect(syncAllTranslations?.admin?.readOnly).toBe(false)
    })

    it('omits the virtual fields from the mongoose schema', () => {
      const model = (payload.db as { collections: Record<string, { schema: { path: (name: string) => unknown } }> }).collections[
        'localized-posts'
      ]
      expect(model.schema.path('syncTranslations')).toBeUndefined()
      expect(model.schema.path('syncAllTranslations')).toBeUndefined()
      expect(model.schema.path('crowdinArticleDirectory')).toBeUndefined()
    })
  })

  describe('No database storage', () => {
    it('does not store syncTranslations', async () => {
      nockCreateSourceTranslationFiles({
        createProjectDirectory: true,
      })
      const post = await payload.create({
        collection: 'localized-posts',
        data: {
          title: 'Test post',
          syncTranslations: true,
        },
      })
      const result = await payload.findByID({
        collection: 'localized-posts',
        id: post.id,
      })
      expect(Object.prototype.hasOwnProperty.call(result, 'syncTranslations')).toBeFalsy()
      const raw = await rawLocalizedPost(`${post.id}`)
      expect(raw).not.toHaveProperty('syncTranslations')
    })
    it('does not store syncAllTranslations', async () => {
      nockCreateSourceTranslationFiles({})
      const post = await payload.create({
        collection: 'localized-posts',
        data: {
          title: 'Test post',
          syncAllTranslations: true,
        },
      })
      const result = await payload.findByID({
        collection: 'localized-posts',
        id: post.id,
      })
      expect(Object.prototype.hasOwnProperty.call(result, 'syncAllTranslations')).toBeFalsy()
      const raw = await rawLocalizedPost(`${post.id}`)
      expect(raw).not.toHaveProperty('syncAllTranslations')
    })
    it('does not store crowdinArticleDirectory on the document', async () => {
      nockCreateSourceTranslationFiles({})
      const post = await payload.create({
        collection: 'localized-posts',
        data: { title: 'Test post' },
      })
      const result = await payload.findByID({
        collection: 'localized-posts',
        id: post.id,
      })
      expect((result['crowdinArticleDirectory'] as CrowdinArticleDirectory)?.id).toBeTruthy()
      const raw = await rawLocalizedPost(`${post.id}`)
      expect(raw).not.toHaveProperty('crowdinArticleDirectory')
    })
  })

  describe('Sync checkboxes still load translations', () => {
    it('loads the current locale when Sync translations is ticked on save', async () => {
      nockCreateSourceTranslationFiles({})
      nockFileTranslation('de', { title: 'Testbeitrag' })

      const post = await payload.create({
        collection: 'localized-posts',
        data: { title: 'Test post', _status: 'published' },
      })
      expect(post._status).toBe('published')
      await payload.update({
        collection: 'localized-posts',
        id: post.id,
        locale: 'de_DE',
        data: { syncTranslations: true, _status: 'published' },
      })

      const de = await payload.findByID({
        collection: 'localized-posts',
        id: post.id,
        locale: 'de_DE',
        fallbackLocale: false,
      })
      const deDraft = await payload.findByID({
        collection: 'localized-posts',
        id: post.id,
        locale: 'de_DE',
        draft: true,
        fallbackLocale: false,
      })
      const en = await payload.findByID({
        collection: 'localized-posts',
        id: post.id,
        locale: 'en',
      })
      expect(
        { published: de['title'], draft: deDraft['title'] },
        'German title after ticking Sync translations',
      ).toEqual({ published: 'Testbeitrag', draft: 'Testbeitrag' })
      expect(en['title']).toEqual('Test post')
      expect(Object.prototype.hasOwnProperty.call(de, 'syncTranslations')).toBeFalsy()
    })

    it('loads every locale when Sync all translations is ticked on save', async () => {
      nockCreateSourceTranslationFiles({})
      nockFileTranslation('de', { title: 'Testbeitrag' })
      nockFileTranslation('fr', { title: "Poste d'essai" })

      const post = await payload.create({
        collection: 'localized-posts',
        data: { title: 'Test post', _status: 'published' },
      })
      await payload.update({
        collection: 'localized-posts',
        id: post.id,
        locale: 'de_DE',
        data: { syncAllTranslations: true, _status: 'published' },
      })

      const de = await payload.findByID({
        collection: 'localized-posts',
        id: post.id,
        locale: 'de_DE',
        fallbackLocale: false,
      })
      const fr = await payload.findByID({
        collection: 'localized-posts',
        id: post.id,
        locale: 'fr_FR',
        fallbackLocale: false,
      })
      expect(de['title']).toEqual('Testbeitrag')
      expect(fr['title']).toEqual("Poste d'essai")
      expect(Object.prototype.hasOwnProperty.call(de, 'syncAllTranslations')).toBeFalsy()
    })

    it('does not pull translations or store the tick when triggerAfterChange is false', async () => {
      nockCreateSourceTranslationFiles({})

      const post = await payload.create({
        collection: 'localized-posts',
        data: { title: 'Test post' },
      })
      await payload.update({
        collection: 'localized-posts',
        id: post.id,
        locale: 'de_DE',
        data: { syncTranslations: true },
        context: { triggerAfterChange: false },
      })

      const de = await payload.findByID({
        collection: 'localized-posts',
        id: post.id,
        locale: 'de_DE',
      })
      const raw = await rawLocalizedPost(`${post.id}`)
      expect(de['title']).toEqual('Test post')
      expect(Object.prototype.hasOwnProperty.call(de, 'syncTranslations')).toBeFalsy()
      expect(raw).not.toHaveProperty('syncTranslations')
    })
  })
})
