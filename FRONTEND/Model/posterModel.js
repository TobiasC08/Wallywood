export const getPosters = async () => {
  const response = await fetch("http://localhost:3000/posters");

  if (!response.ok) {
    throw new Error("Kunne ikke hente plakater");
  }

  const posters = await response.json();
  return posters;
};