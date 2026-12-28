'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

test('release workflow validates macOS before publishing a cross-platform release', () => {
  const workflow = read('.github/workflows/release.yml');
  assert.match(workflow, /macos-release-preflight:/);
  assert.match(workflow, /windows-release:\s+    runs-on: windows-latest\s+    needs: macos-release-preflight/);
  assert.match(workflow, /CSC_IDENTITY_AUTO_DISCOVERY: "false"/);
});
