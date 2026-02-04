import Privacy from "@/components/v3/Privacy"
import { readFile } from 'fs/promises';
import { join } from 'path';

export default async function TermsofUse() {
  const filePath = join(process.cwd(), 'src/app', 'terms', 'terms.md');
  const content = await readFile(filePath, 'utf-8');
  return <Privacy content={content} />
}
