import type { BaseParserContextOptions } from '../context/parser.ts';
import BaseAsyncParserContext from '../context/parser/async.ts';
import type { SerovalMode } from '../plugin.ts';

export type AsyncParserContextOptions = Omit<BaseParserContextOptions, 'refs'>;

export default class AsyncParserContext extends BaseAsyncParserContext {
  readonly mode: SerovalMode = 'vanilla';
}
