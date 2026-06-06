import fs from 'fs';

const results = fs.readFileSync('frontend/src/lib/results.ts', 'utf8');
const startMarker = 'const typeProfiles: Record<string, PersonalityResult> = {';
const startIdx = results.indexOf(startMarker);
if (startIdx === -1) { console.error('NOT FOUND'); process.exit(1); }

const openBrace = results.indexOf('{', startIdx);
let braceCount = 1;
let pos = openBrace + 1;
let inString = false;
let inTemplate = false;
let strChar = null;

while (pos < results.length && braceCount > 0) {
  const ch = results[pos];
  const prev = pos > 0 ? results[pos-1] : '';
  
  if (!inString && !inTemplate) {
    if (ch === '"' || ch === "'") { inString = true; strChar = ch; }
    else if (ch === '`') { inTemplate = true; }
    else if (ch === '{') braceCount++;
    else if (ch === '}') braceCount--;
  } else if (inString) {
    if (ch === strChar && prev !== '\\') inString = false;
  } else if (inTemplate) {
    if (ch === '`' && prev !== '\\') inTemplate = false;
  }
  pos++;
}

const typeProfilesText = results.slice(openBrace, pos);
const output = 'const TYPE_PROFILES = ' + typeProfilesText + ';\n';
fs.writeFileSync('type_profiles_data.js', output);
console.log('Extracted ' + output.length + ' bytes to type_profiles_data.js');
