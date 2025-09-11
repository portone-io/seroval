import BaseAsyncParserContext from '../context/parser/async.ts';
import type { SerovalMode } from '../plugin.ts';
import type { CrossParserContextOptions } from './parser.ts';

export type CrossAsyncParserContextOptions = CrossParserContextOptions;

export default class CrossAsyncParserContext extends BaseAsyncParserContext {
  readonly mode: SerovalMode = 'cross';
}
