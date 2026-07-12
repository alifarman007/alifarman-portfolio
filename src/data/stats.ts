import { products } from './products';

export const stats = {
  systemsBuilt: products.length,
  systemsLive: products.filter((p) => p.status === 'COMPLETED').length,
  yearsBuilding: new Date().getFullYear() - 2020, // career start 2020
  teamSize: 7,
  enterpriseClients: 7, // matches the Clients.tsx list
  cameraFeeds: 26,
  docsInRag: 13000,
};
