import ClientComponent from "./ClientComponent"
import { readFile } from 'fs/promises';
import { join } from 'path';

export default async function PrivacyPolicy() {
  const filePath = join(process.cwd(), 'src/app', 'privacy', 'privacy-policy.md');
  const content = await readFile(filePath, 'utf-8');
  return <ClientComponent content={content} />
}