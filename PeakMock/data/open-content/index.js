// Open-source based PeakMock content packs. Loaded into the database on start-up
// (see mergeSeedContent in server.js). Admin can edit or delete any of them.

// Raise this number whenever the tests below change: copies in existing databases
// with a lower version are then replaced, unless an admin edited them.
const CONTENT_VERSION = 2;

module.exports = [
  ...require('./ielts-reading'),
  ...require('./ielts-listening'),
  ...require('./ielts-writing-speaking'),
  ...require('./sat')
].map((test) => ({ ...test, contentVersion: CONTENT_VERSION }));
