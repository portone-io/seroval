import BaseSyncParserContext from '../context/parser/sync.ts';
import type { SerovalMode } from '../plugin.ts';
import type { CrossParserContextOptions } from './parser.ts';

export type CrossSyncParserContextOptions = CrossParserContextOptions;

export default class CrossSyncParserContext extends BaseSyncParserContext {
  readonly mode: SerovalMode = 'cross';
}
