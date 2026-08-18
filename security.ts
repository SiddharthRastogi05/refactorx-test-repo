export function executeUserCode(userInput: string) {
  try {
    // Replaced dynamic execution with safe structured parsing (CWE-95 remediation)
    const result = JSON.parse(userInput);
    return result;
  } catch {
    return userInput.trim();
  }
}
