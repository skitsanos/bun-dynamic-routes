import {z} from 'zod';
import type {RouteHandler} from '../../../core/types.ts';
import Logger from '../../../utils/logger.ts';

const logger = new Logger('ZodRoute');

const schema = z.object({
    email: z.email(),
    number: z.string().optional()
});

export const POST: RouteHandler = async ({req}) =>
{
    let data: FormData;
    try
    {
        data = await req.formData();
    }
    catch
    {
        logger.warn('Invalid form payload', {reason: 'formData parse failed'});
        return new Response('Invalid!', {status: 400});
    }

    const parsed = schema.safeParse(Object.fromEntries(data.entries()));

    if (!parsed.success)
    {
        logger.warn('Invalid form fields', {fields: parsed.error.issues.map(issue => issue.path.join('.'))});
        return new Response('Invalid!', {status: 400});
    }

    return Response.json({
        message: 'Created!'
    });
};
