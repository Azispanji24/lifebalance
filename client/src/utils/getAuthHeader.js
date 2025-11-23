export function getAuthHeader() {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user?.token) return {};
  return { Authorization: `Bearer ${user.token}` };
}
