import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
const joke = `At 3am, the agents spin up, hunt the bounties, and the first one to sleep gets the payout`;
writeFileSync(join(dir, 'entry.txt'), joke, 'utf8');
export { joke };
