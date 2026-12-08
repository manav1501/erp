import { MongoClient } from 'mongodb';

function arg(name, fallback) {
  const idx = process.argv.indexOf(`--${name}`);
  if (idx >= 0 && process.argv[idx + 1]) return process.argv[idx + 1];
  return fallback;
}

const host = arg('host', '127.0.0.1');
const port = Number(arg('port', '27017'));
const replSet = arg('replSet', 'stockroom-local');
const uri = `mongodb://${host}:${port}/?directConnection=true`;

const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 5000,
});

await client.connect();
const admin = client.db('admin');

try {
  try {
    const status = await admin.command({ replSetGetStatus: 1 });
    console.log(
      JSON.stringify({
        alreadyInitialized: true,
        set: status.set,
        members: status.members?.map((m) => ({ name: m.name, stateStr: m.stateStr })),
      }),
    );
  } catch (error) {
    const code = error?.codeName || error?.code;
    if (code !== 'NotYetInitialized' && code !== 94) {
      throw error;
    }
    const result = await admin.command({
      replSetInitiate: {
        _id: replSet,
        members: [{ _id: 0, host: `localhost:${port}` }],
      },
    });
    console.log(JSON.stringify({ initiated: true, ok: result.ok }));
  }

  const deadline = Date.now() + 90_000;
  let hello;
  while (Date.now() < deadline) {
    hello = await admin.command({ hello: 1 });
    if (hello.isWritablePrimary && hello.setName === replSet) {
      const build = await admin.command({ buildInfo: 1 });
      const fcv = await admin.command({ getParameter: 1, featureCompatibilityVersion: 1 });
      console.log(
        JSON.stringify({
          ready: true,
          version: build.version,
          setName: hello.setName,
          isWritablePrimary: true,
          me: hello.me,
          fcv: fcv.featureCompatibilityVersion?.version,
        }),
      );
      process.exit(0);
    }
    await new Promise((r) => setTimeout(r, 1500));
  }
  console.error('Timed out waiting for writable primary', hello);
  process.exit(1);
} finally {
  await client.close();
}
