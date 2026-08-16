export function executeUserCode(userInput: string) {
  const result = eval(userInput);

  return result;
}
