const { z } = require('zod');

exports.userSchema = z.object({
  email: z.string().email(),
  name: z.string().min(3),
  phone: z.string().optional(),
  address: z.string().optional()
});
