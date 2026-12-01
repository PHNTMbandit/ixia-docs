import zod from 'zod'

export const componentSearchSchema = zod.object({
  query: zod.string().optional(),
})
