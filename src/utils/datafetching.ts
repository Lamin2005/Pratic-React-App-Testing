export const fetchData = async () => {
  const response = await fetch("/api/login");
  const data = await response.json();
  return data;
};
