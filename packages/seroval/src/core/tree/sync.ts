import BaseSyncParserContext from '../context/parser/sync.ts';
import type { BaseParserContextOptions } from '../context/parser.ts';
import type { SerovalMode } from '../plugin.ts';

export type SyncParserContextOptions = Omit<BaseParserContextOptions, 'refs'>;

export default class SyncParserContext extends BaseSyncParserContext {
  readonly mode: SerovalMode = 'vanilla';
}
