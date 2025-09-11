/**
 * An opaque reference allows hiding values from the serializer.
 */
export class OpaqueReference<V, R = undefined> {
  public readonly value: V;
  public readonly replacement?: R;

  constructor(
    value: V,
    replacement?: R,
  ) {
    this.value = value;
    this.replacement = replacement;
  }
}
