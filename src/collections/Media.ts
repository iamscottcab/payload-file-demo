import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      async ({ operation, req }) => {
      if (operation === 'create') {
        await req.payload.create({
          collection: 'others',
          req,
          data: {
            name: 'Some generated name',
          },
        });
      }
    },
    ({ req }) => {
      // Undefined if req is passed above, otherwise the file name is logged
      // This causes unexpected behaviour for users who want to use req in afterChange hooks for media collections, as they will not be able to access req.file
      // e.g. azure storage adapter silently fails here because req.file is undefined.
      console.log(req.file?.name);
    }
    ]
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
  upload: true,
}
