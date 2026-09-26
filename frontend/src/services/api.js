const API_BASE_URL = 'https://cosmo-travel.onrender.com/api';

/**
 * Fetch all hotels with optional destination query
 */
export async function getHotels(destination = '') {
  let url = `${API_BASE_URL}/hotels`;
  if (destination) {
    url += `?city=${encodeURIComponent(destination)}`;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch hotels');
  return await res.json();
}

/**
 * Fetch a single hotel by ID
 */
export async function getHotelById(id) {
  const res = await fetch(`${API_BASE_URL}/hotels/${id}`);
  if (!res.ok) throw new Error('Failed to fetch hotel details');
  return await res.json();
}

/**
 * Fetch all restaurants with optional destination query
 */
export async function getRestaurants(destination = '') {
  let url = `${API_BASE_URL}/restaurants`;
  if (destination) {
    url += `?city=${encodeURIComponent(destination)}`;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch restaurants');
  return await res.json();
}

/**
 * Fetch a single restaurant by ID
 */
export async function getRestaurantById(id) {
  const res = await fetch(`${API_BASE_URL}/restaurants/${id}`);
  if (!res.ok) throw new Error('Failed to fetch restaurant details');
  return await res.json();
}

/**
 * User Sign In
 */
export async function signIn(email, password) {
  const res = await fetch(`${API_BASE_URL}/auth/signin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  return { ok: res.ok, data };
}

/**
 * User Sign Up
 */
export async function signUp(name, email, password) {
  const res = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });
  const data = await res.json();
  return { ok: res.ok, data };
}
