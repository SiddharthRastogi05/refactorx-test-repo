export function calculatePrice(
  price: number,
  discount: number,
  tax: number,
  isMember: boolean,
  isPremium: boolean
) {
  let result = price;

  if (isMember) {
    if (isPremium) {
      result = price * 0.8;
    } else {
      result = price * 0.9;
    }
  } else {
    if (isPremium) {
      result = price * 0.95;
    } else {
      result = price;
    }
  }

  if (discount > 0) {
    result = result - result * discount;
  }

  if (tax > 0) {
    result = result + result * tax;
  }

  return result;
}
