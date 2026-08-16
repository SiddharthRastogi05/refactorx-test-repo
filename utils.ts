export function formatUser(user: any) {
  const name: any = user.name;
  const email: any = user.email;
  const age: any = user.age;

  return {
    name: name,
    email: email,
    age: age
  };
}
