import type { BaseDeserializerOptions } from '../context/deserializer.ts';
import BaseDeserializerContext from '../context/deserializer.ts';
import type { SerovalMode } from '../plugin.ts';

export type CrossDeserializerContextOptions = BaseDeserializerOptions;

export default class CrossDeserializerContext extends BaseDeserializerContext {
  readonly mode: SerovalMode = 'cross';

  assignIndexedValue<T>(index: number, value: T): T {
    if (!this.refs.has(index)) {
      this.refs.set(index, value);
    }
    return value;
  }
}
