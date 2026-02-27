export const fakeLogin = async (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        name: "Admin",
        email: data.email,
      });
    }, 1000);
  });
};