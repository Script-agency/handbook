import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docsDir = path.join(root, 'docs');
const outputDir = path.join(root, 'static');
const outputFile = path.join(outputDir, 'search-index.json');

function walk(directory) {
  return fs.readdirSync(directory, {withFileTypes: true}).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(fullPath) : /\.(md|mdx)$/i.test(entry.name) ? [fullPath] : [];
  });
}

function toPlainText(markdown) {
  return markdown
    .replace(/^---\s*[\s\S]*?\n---\s*/m, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/[>*_~|]/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const documents = walk(docsDir).map((file) => {
  const relativePath = path.relative(docsDir, file).split(path.sep).join('/');
  const raw = fs.readFileSync(file, 'utf8');
  const heading = raw.match(/^#\s+(.+)$/m)?.[1]?.trim();
  const title = heading || path.basename(file, path.extname(file));
  const text = toPlainText(raw);
  const route = `/docs/${relativePath.replace(/\.(md|mdx)$/i, '')}`;

  return {
    title,
    route,
    content: text,
    excerpt: text.slice(0, 260),
  };
}).sort((a, b) => a.title.localeCompare(b.title, 'ru'));

fs.mkdirSync(outputDir, {recursive: true});
fs.writeFileSync(outputFile, JSON.stringify(documents), 'utf8');
console.log(`Search index generated: ${documents.length} documents → ${path.relative(root, outputFile)}`);
