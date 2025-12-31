import axios from 'axios';

const PRIMARY = process.env.REACT_APP_API_URL || 'http://localhost:6001/api';

function altUrl(url) {
  try {
    // swap port 6000 <-> 5000 if present, else return original
    if (url.includes(':6000')) return url.replace(':6000', ':5000');
    if (url.includes(':5000')) return url.replace(':5000', ':6000');
    return url;
  } catch (e) {
    return url;
  }
}

async function post(path, data, config) {
  const url = PRIMARY.replace(/\/+$/, '') + '/' + path.replace(/^\/+/, '');
  try {
    return await axios.post(url, data, config);
  } catch (err) {
    // If server responded with error, propagate it
    if (err.response) throw err;
    // Network error: try fallback
    const fallbackUrl = altUrl(url);
    if (fallbackUrl === url) throw err;
    try {
      const res = await axios.post(fallbackUrl, data, config);
      return res;
    } catch (err2) {
      // Attach both errors for debugging
      const e = new Error('Both primary and fallback requests failed');
      e.primary = err;
      e.fallback = err2;
      // mimic axios error shape when no response
      e.request = err.request || null;
      throw e;
    }
  }
}

export default { post };
