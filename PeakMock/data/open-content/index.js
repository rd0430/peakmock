// Open-source based PeakMock content packs. Loaded into the database on start-up
// (see mergeSeedContent in server.js). Admin can edit or delete any of them.
module.exports = [
  ...require('./ielts-reading'),
  ...require('./ielts-listening'),
  ...require('./ielts-writing-speaking'),
  ...require('./sat')
];
