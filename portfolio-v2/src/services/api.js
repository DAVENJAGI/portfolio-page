// GETS DATA FROM THE PORTFOLIO JSON
import portfolio from '../data/portfolio.json';

export const api = {
  async get(path) {
    if (path !== '/portfolio') {
      const err = new Error(`Unknown path: ${path}`);
      err.response = null;
      throw err;
    }
    return portfolio;
  },
};
