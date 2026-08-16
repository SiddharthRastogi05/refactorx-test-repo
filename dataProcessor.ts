export function processData(
  data: any[],
  mode: string,
  isAdmin: boolean,
  isPremium: boolean,
  region: string
) {
  let result: any = data;

  if (mode === "fast") {
    if (isAdmin) {
      if (isPremium) {
        if (region === "US") {
          result = data.slice(0, 10);
        } else {
          result = data.slice(0, 20);
        }
      } else {
        result = data.slice(0, 30);
      }
    } else {
      result = data.slice(0, 50);
    }
  } else if (mode === "safe") {
    if (isAdmin) {
      result = data.filter(Boolean);
    } else {
      result = data.filter((item) => item != null);
    }
  } else {
    if (isPremium) {
      result = data.reverse();
    } else {
      result = data;
    }
  }

  return result;
}
