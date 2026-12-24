// services/chat/thread_cache.js - Node driver, MongoDB 8.0 replica set.
// The full history lives in the `messages` collection. `threads.recent` is only a
// preview of the 50 newest messages for the sidebar.

async function setup(db) {
  await db.createCollection('threads', {
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['lastMessageAt', 'messageCount'],
        properties: {
          lastMessageAt: { bsonType: 'int' }, // epoch milliseconds
          messageCount: { bsonType: 'int', minimum: 0 },
        },
      },
    },
    validationAction: 'error',
  });
}

// Staging fixtures use lastMessageAt values such as 1, 2, 3.
async function createThread(db, _id, now = Date.now()) {
  await db.collection('threads').insertOne({ _id, recent: [], messageCount: 0, lastMessageAt: now });
}

async function onMessage(db, threadId, msg) {
  await db.collection('messages').insertOne({ threadId, ...msg });
  await db.collection('threads').updateOne(
    { _id: threadId },
    {
      $push: { recent: { $each: [msg], $sort: { at: -1 }, $slice: -50 } },
      $inc: { messageCount: 1 },
      $set: { lastMessageAt: msg.at },
    }
  );
}

// Nightly report: how much of each thread document is the preview?
async function sizeReport(db) {
  return db
    .collection('threads')
    .aggregate([
      { $project: { total: { $bsonSize: '$$ROOT' }, preview: { $bsonSize: '$recent' } } },
      { $sort: { preview: -1 } },
      { $limit: 20 },
    ])
    .toArray();
}

module.exports = { setup, createThread, onMessage, sizeReport };
