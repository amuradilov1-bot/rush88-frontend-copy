export const withMinDuration = async <T>(
  fn: () => Promise<T>,
  minMs = 1000,
): Promise<T> => {
  const [result] = await Promise.all([
    fn(),
    new Promise<void>(resolve => setTimeout(resolve, minMs)),
  ]);
  return result;
};
