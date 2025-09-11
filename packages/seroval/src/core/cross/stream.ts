import type { BaseStreamParserContextOptions } from '../context/parser/stream.ts';
import BaseStreamParserContext from '../context/parser/stream.ts';
import type { SerovalMode } from '../plugin.ts';

export type CrossStreamParserContextOptions = BaseStreamParserContextOptions;

export default class CrossStreamParserContext extends BaseStreamParserContext {
  readonly mode: SerovalMode = 'cross';
}
