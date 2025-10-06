export function getUserRole() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    console.log(payload.role)
    return payload.role || null;
  } catch {
    return null;
  }
}