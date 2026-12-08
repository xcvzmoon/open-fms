import { defineHandler, defineRouteMeta } from 'nitro';
import { HTTPError, readBody } from 'nitro/h3';
import * as v from 'valibot';
import { handleRedeemSetupCode, toRegistrationFailure } from '~/server/registration/service.ts';

defineRouteMeta({
  openAPI: {
    tags: ['signup'],
    summary: 'Redeem setup code',
    description: 'Consumes a one-time setup code and returns the caller id.',
    responses: {
      200: { description: 'Code redeemed' },
      400: { description: 'Invalid or expired code' },
    },
  },
});

const schema = v.object({
  code: v.pipe(v.string(), v.minLength(32), v.maxLength(128)),
});

export default defineHandler(async (event) => {
  const parsed = v.safeParse(schema, await readBody(event));
  if (!parsed.success) {
    throw new HTTPError('SETUP_CODE_INPUT_INVALID', { status: 400 });
  }

  try {
    const user = event.context.user;
    if (!user) {
      throw new HTTPError('AUTH_REQUIRED', { status: 401 });
    }
    return await handleRedeemSetupCode(parsed.output.code, user.id);
  } catch (error) {
    const failure =
      error instanceof Error ? toRegistrationFailure(error) : { code: 'REGISTRATION_FAILED' };
    throw new HTTPError(failure.code, { status: 400 });
  }
});
