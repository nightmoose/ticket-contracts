// Offline manifest check using the same @forge/manifest validators `forge lint` runs.
// (`forge lint` itself needs a logged-in Forge CLI; this runs in CI without credentials.)
const fs = require('fs');
const { validate } = require('@forge/manifest');
const YAML = require('yaml');

function checkAppRovo() {
  const doc = YAML.parse(fs.readFileSync('manifest.yml', 'utf8'));
  const modules = (doc && doc.modules) || {};
  const needsRovo = Boolean(modules['rovo:mcp'] || modules['rovo:skill']);
  const rovo = doc && doc.app && doc.app.rovo;
  const problems = [];
  if (needsRovo && !rovo) {
    problems.push('app.rovo is required when the manifest has a rovo:mcp or rovo:skill module');
  }
  if (rovo) {
    const tag = rovo.tag == null ? '' : String(rovo.tag);
    const description = rovo.description == null ? '' : String(rovo.description);
    const keywords = Array.isArray(rovo.keywords) ? rovo.keywords.map((k) => String(k)) : [];
    if (tag.length > 8) problems.push(`app.rovo.tag length ${tag.length} exceeds 8`);
    if (description.length > 100) problems.push(`app.rovo.description length ${description.length} exceeds 100`);
    const joined = keywords.join('').length;
    if (joined > 50) problems.push(`app.rovo.keywords combined length ${joined} exceeds 50`);
  }
  for (const message of problems) console.error(`error: ${message}`);
  return problems.length === 0;
}

(async () => {
  const r = await validate(false, 'manifest.yml');
  // The bundled JSON schema lags the platform; app.rovo is validated by checkAppRovo() below instead.
  const errors = (r.errors || []).filter((e) => !String(e.message || '').includes("additional property 'rovo'"));
  if ((r.errors || []).length !== errors.length && errors.every((e) => (e.level || 'error') !== 'error')) r.success = true;
  for (const e of errors) console.error(`${e.level || 'error'}: ${e.message}${e.reference ? ` (${e.reference})` : ''}${e.line ? ` line ${e.line}` : ''}`);
  const fatal = errors.filter((e) => (e.level || 'error') === 'error');
  console.log(`manifest: ${r.success && fatal.length === 0 ? 'valid' : 'INVALID'} (${errors.length} message(s))`);
  const rovoOk = checkAppRovo();
  if (rovoOk) console.log('app.rovo: ok');
  process.exit(r.success && fatal.length === 0 && rovoOk ? 0 : 1);
})();
