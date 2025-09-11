import { decode, encode } from 'turbo-stream';

export const name = 'turbo-stream';

export function toString(data: unknown) {
  return encode(data);
}

export function fromString(str: string) {
  const encoded = encode(str);
  return decode(encoded.pipeThrough(new TransformStream({
    transform(chunk, controller) {
      for (const char of chunk) {
        controller.enqueue(char);
      }
    },
  })));
}
