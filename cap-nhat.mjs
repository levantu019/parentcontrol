// Chạy trước mỗi lần Cloudflare dựng server: lấy mã mới nhất từ kho gốc, giữ nguyên tên server của bạn.
// Trên máy tính thì không làm gì, để không đè lên phần bạn đang sửa.
import { execFileSync } from 'node:child_process';
import { createHash, createPublicKey, verify } from 'node:crypto';
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';

const SOURCE = process.env.PARENTCONTROL_SOURCE || 'https://github.com/levantu019/parentcontrol.git';
// Khóa công khai của tác giả. Bản nào không có chữ ký đúng thì không cài, server giữ nguyên bản đang chạy.
const AUTHOR_KEY = 'MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAENj9GPOpWvTJOIZPT69SYPPOuCRzcJIl4AVVYE1VhFmz7Qp6NgFbJclc82buTpxP76GBrS8e2cPuqM1Wp+mMkFw==';
const NAME = /^name\s*=\s*"([^"]+)"/m;

function checkSignature(dir) {
  const keep = 'Giữ nguyên bản đang chạy.';
  const file = join(dir, 'web/tai/chu-ky.json');
  if (!existsSync(file)) throw new Error(`Bản tải về không có chữ ký của tác giả. ${keep}`);
  const { body, signature } = JSON.parse(readFileSync(file, 'utf8'));
  const key = createPublicKey({ key: Buffer.from(AUTHOR_KEY, 'base64'), format: 'der', type: 'spki' });
  if (!verify('sha256', Buffer.from(`parentcontrol-release\n${body}`), { key, dsaEncoding: 'ieee-p1363' }, Buffer.from(signature, 'base64'))) throw new Error(`Chữ ký của bản tải về không đúng. ${keep}`);
  const { time, files } = JSON.parse(body);
  const now = JSON.parse(readFileSync('web/tai/phien-ban.json', 'utf8')).time;
  if (time < now) throw new Error(`Bản tải về (${time}) cũ hơn bản đang chạy (${now}). ${keep}`);
  for (const [name, sum] of Object.entries(files)) {
    const path = join(dir, name);
    if (!existsSync(path) || createHash('sha256').update(readFileSync(path)).digest('hex') !== sum) throw new Error(`${name} khác bản tác giả đã ký. ${keep}`);
  }
  for (const part of ['server', 'web']) {
    for (const entry of readdirSync(join(dir, part), { recursive: true, withFileTypes: true })) {
      const name = relative(dir, join(entry.parentPath, entry.name));
      if (!entry.isDirectory() && name !== 'web/tai/chu-ky.json' && !Object.hasOwn(files, name)) throw new Error(`${name} không có trong bản tác giả đã ký. ${keep}`);
    }
  }
}

if (!process.env.CI && !process.env.WORKERS_CI) {
  console.log('Không chạy trên Cloudflare: dùng mã đang có trong máy.');
} else {
  const name = readFileSync('wrangler.toml', 'utf8').match(NAME)?.[1];
  if (!name) throw new Error('Không thấy tên server trong wrangler.toml.');
  const temp = mkdtempSync(join(tmpdir(), 'parentcontrol-'));
  execFileSync('git', ['clone', '--quiet', '--depth', '1', SOURCE, temp], { stdio: 'inherit' });
  checkSignature(temp);
  const lock = readFileSync('package-lock.json', 'utf8');
  for (const part of ['server', 'web']) rmSync(part, { recursive: true, force: true });
  cpSync(temp, '.', { recursive: true, filter: (path) => path !== join(temp, '.git') });
  rmSync(temp, { recursive: true, force: true });
  writeFileSync('wrangler.toml', readFileSync('wrangler.toml', 'utf8').replace(NAME, `name = "${name}"`));
  if (readFileSync('package-lock.json', 'utf8') !== lock) execFileSync('npm', ['ci', '--no-audit', '--no-fund'], { stdio: 'inherit' });
  console.log(`Đã lấy bản ${JSON.parse(readFileSync('web/tai/phien-ban.json', 'utf8')).time} cho server ${name}.`);
}
