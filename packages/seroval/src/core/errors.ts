import { serializeString } from './string.ts';
import type { SerovalNode } from './types.ts';

const { toString: objectToString } = /* @__PURE__ */ Object.prototype;

function getErrorMessage(type: string, cause: any): string {
  if (cause instanceof Error) {
    return `Seroval caught an error during the ${type} process.
  
${cause.name}
${cause.message}

- For more information, please check the "cause" property of this error.
- If you believe this is an error in Seroval, please submit an issue at https://github.com/lxsmnsyc/seroval/issues/new`;
  }
  return `Seroval caught an error during the ${type} process.

"${objectToString.call(cause)}"

For more information, please check the "cause" property of this error.`;
}

export class SerovalError extends Error {
  public cause: any;
  constructor(
    type: string,
    cause: any,
  ) {
    super(getErrorMessage(type, cause));
    this.cause = cause;
  }
}

export class SerovalParserError extends SerovalError {
  constructor(cause: any) {
    super('parsing', cause);
  }
}

export class SerovalSerializationError extends SerovalError {
  constructor(cause: any) {
    super('serialization', cause);
  }
}

export class SerovalDeserializationError extends SerovalError {
  constructor(cause: any) {
    super('deserialization', cause);
  }
}

export class SerovalUnsupportedTypeError extends Error {
  public value: unknown;
  constructor(value: unknown) {
    super(
      `The value ${objectToString.call(value)} of type "${typeof value}" cannot be parsed/serialized.
      
There are few workarounds for this problem:
- Transform the value in a way that it can be serialized.
- If the reference is present on multiple runtimes (isomorphic), you can use the Reference API to map the references.`,
    );
    this.value = value;
  }
}

export class SerovalUnsupportedNodeError extends Error {
  constructor(node: SerovalNode) {
    super('Unsupported node type "' + node.t + '".');
  }
}

export class SerovalMissingPluginError extends Error {
  constructor(tag: string) {
    super('Missing plugin for tag "' + tag + '".');
  }
}

export class SerovalMissingInstanceError extends Error {
  constructor(tag: string) {
    super('Missing "' + tag + '" instance.');
  }
}

export class SerovalMissingReferenceError extends Error {
  public value: unknown;
  constructor(value: unknown) {
    super(
      'Missing reference for the value "' +
        objectToString.call(value) +
        '" of type "' +
        typeof value +
        '"',
    );
    this.value = value;
  }
}

export class SerovalMissingReferenceForIdError extends Error {
  constructor(id: string) {
    super('Missing reference for id "' + serializeString(id) + '"');
  }
}

export class SerovalUnknownTypedArrayError extends Error {
  constructor(name: string) {
    super('Unknown TypedArray "' + name + '"');
  }
}
