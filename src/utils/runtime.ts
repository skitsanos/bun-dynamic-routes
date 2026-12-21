import {join} from 'node:path';

// The bundled bootstrap and route modules loaded from disk share this process flag.
export const isCompiled = Bun.isStandaloneExecutable;

/**
 * Project root. `import.meta.dir` is used rather than `new URL('..', import.meta.url).pathname`
 * because the latter stays percent-encoded, so any path containing a space (or
 * non-ASCII character) resolved to a directory that does not exist.
 */
export const projectRoot = isCompiled ? process.cwd() : join(import.meta.dir, '..', '..');

export const publicDir = join(projectRoot, 'public');
export const routesDir = join(projectRoot, 'src', 'routes');
