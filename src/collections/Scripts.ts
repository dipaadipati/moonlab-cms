import { RowField } from '@payloadcms/ui'
import type { CollectionConfig } from 'payload'

export const Scripts: CollectionConfig = {
  slug: 'scripts',
  access: {
    read: () => true,
    create: () => true
  },
  fields: [
    {   
      name: 'title', 
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'author',
      type: 'text',
      required: true,
    },
    {
      name: 'version', 
      type: 'number',
      required: true
    },
    {
      name: 'script',
      type: 'textarea',
      required: true,
      admin: {
        rows: 30
      }
    },
    {
      name: 'approved',
      type: 'checkbox',
      required: true
    },
    {
      name: 'is_deleted',
      type: 'checkbox',
      defaultValue: false
    }
  ],
}
