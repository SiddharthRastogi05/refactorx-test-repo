export function getUserData(data: any) {
  const user: any = data;

  return {
    name: user.name,
    email: user.email,
    age: user.age
  };
}
