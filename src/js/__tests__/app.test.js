import { getBuffer, ArrayBufferConverter } from "../app";

describe('ArrayBufferConverter', () => {
  let converter;
  let buffer;

  beforeEach(() => {
    converter = new ArrayBufferConverter();
    buffer = getBuffer();
  });

  test('getBuffer возвращает ArrayBuffer', () => {
    expect(buffer).toBeInstanceOf(ArrayBuffer);
  });

  test('метод load сохраняет буфер', () => {
    converter.load(buffer);
    expect(converter.buffer).toBe(buffer);
  });

  test('toString возвращает пустую строку когда буфер не загружен', () => {
    const result = converter.toString();
    expect(result).toBe('');
  });

  test('toString возвращает корректную строку', () => {
    converter.load(buffer);
    
    const result = converter.toString();
    expect(typeof result).toBe('string');
    expect(result).toBe('{"data":{"user":{"id":1,"name":"Hitman","level":10}}}');
  });
});