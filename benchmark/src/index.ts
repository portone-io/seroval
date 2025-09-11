import util from 'util';
import { suite, add, cycle, complete, save } from 'benny';

// fixtures
import circularDedupe from './fixtures/circular-dedupe.ts';
import circularSimple from './fixtures/circular-simple.ts';
import dedupeObject from './fixtures/dedupe-object.ts';
import largeCircularCollection from './fixtures/large-circular-collection.ts';
import largeComplexCollection from './fixtures/large-complex-collection.ts';
import largeDedupeCollection from './fixtures/large-dedupe-collection.ts';
import largeInvalidKeysCollection from './fixtures/large-invalid-keys-collection.ts';
import largeSimpleCollection from './fixtures/large-simple-collection.ts';
import simpleObject from './fixtures/simple-object.ts';
import smallCollection from './fixtures/small-collection.ts';

// tools
import * as devalue from './tools/devalue.ts';
import * as flatted from './tools/flatted.ts';
import * as json from './tools/json.ts';
import * as njson from './tools/next-json.ts';
import * as oson from './tools/oson.ts';
import * as serializeJS from './tools/serialize-javascript.ts';
import * as seroval from './tools/seroval.ts';
import * as superjson from './tools/superjson.ts';
import * as tosource from './tools/tosource.ts';
import * as turboStream from './tools/turbo-stream.ts';
import * as warp10 from './tools/warp10.ts';

const tools = [
  devalue,
  flatted,
  json,
  njson,
  oson,
  serializeJS,
  seroval,
  superjson,
  tosource,
  turboStream,
  warp10,
];

const fixtures = {
  'circular-dedupe': circularDedupe,
  'circular-simple': circularSimple,
  'dedupe-object': dedupeObject,
  'large-circular-collection': largeCircularCollection,
  'large-complex-collection': largeComplexCollection,
  'large-dedupe-collection': largeDedupeCollection,
  'large-invalid-keys-collection': largeInvalidKeysCollection,
  'large-simple-collection': largeSimpleCollection,
  'simple-object': simpleObject,
  'small-collection': smallCollection,
};

async function run() {
  for (const [key, value] of Object.entries(fixtures)) {
    const suiteName = key;
    const getData = value as () => unknown;

    // Skip benchmarks that couldn't properly serialize and hydrate the structure.
    const toolsForFixture = await Promise.all(
      tools.map(async tool => {
        let skip = false;
        try {
          skip = !util.isDeepStrictEqual(
            await tool.fromString(await tool.toString(getData())),
            getData(),
          );
        } catch {
          skip = true;
        }

        return { ...tool, utils: tool, skip };
      }),
    );

    void suite(
      `${suiteName} to string`,
      ...toolsForFixture.map(({ name, utils, skip }) =>
        (skip ? add.skip : add)(name, () => {
          utils.toString(getData());
        }),
      ),
      cycle(),
      complete(),
      save({
        file: `${suiteName} to string`,
        folder: 'results/json',
      }),
      save({
        file: `${suiteName} to string`,
        folder: 'results/charts',
        format: 'chart.html',
      }),
      save({
        file: `${suiteName} to string`,
        folder: 'results/csv',
        format: 'csv',
      }),
    );

    void suite(
      `${suiteName} from string`,
      ...toolsForFixture.map(({ name, utils }) =>
        // This does not account for parse time since eval is cached.
        // skipped for now because it is not useful until a way to avoid eval cache is found.
        add.skip(name, () => {
          const sampleOutput = utils.toString(getData());
          return (): void => {
            utils.fromString(sampleOutput);
          };
        }),
      ),
      cycle(),
      complete(),
      save({
        file: `${suiteName} from string`,
        folder: 'results/json',
      }),
      save({
        file: `${suiteName} from string`,
        folder: 'results/charts',
        format: 'chart.html',
      }),
      save({
        file: `${suiteName} from string`,
        folder: 'results/csv',
        format: 'csv',
      }),
    );
  }
}

void run();
