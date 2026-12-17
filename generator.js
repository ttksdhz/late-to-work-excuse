// SPDX-License-Identifier: MIT
// One Line: The Funniest Excuse for Being Late to Work
// make.fun bounty slug: u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf
"use strict";

const ENTRY = "My alarm clock was abducted by a time-traveling squirrel; it returned just as I was about to leave, demanding a nut as ransom.";

function generateEntry() {
  return ENTRY;
}

if (require.main === module) {
  console.log(generateEntry());
}

module.exports = { generateEntry, ENTRY };
