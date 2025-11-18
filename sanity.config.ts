import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {markdownSchema} from 'sanity-plugin-markdown'
import {media} from 'sanity-plugin-media'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'

export default defineConfig({
  name: 'default',
  title: 'Chatpoka',

  projectId: 'jwepyl2n',
  dataset: 'production',

  plugins: [
    structureTool({structure}),
    visionTool(),
    markdownSchema(),
    media(),
  ],

  schema: {
    types: schemaTypes,
  },
})
