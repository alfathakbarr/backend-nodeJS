const { z } = require('zod');

exports.productSchema = z.object({
  name: z.string(),
  price: z.number(),
  stock: z.number(),
  description: z.string().optional(),
  category: z.string().optional()
});
