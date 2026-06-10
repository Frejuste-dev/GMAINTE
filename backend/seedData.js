const SITES_DEF = ['Siège Abidjan', 'Agence Cocody', 'Agence Yopougon', 'Site Bouaké'];

const USERS_DEF = [
  { id: 1, nom: 'Ephrem TROH', email: 'support.info@sibmci.com', role: 'Super Admin', direction: 'DSI', service: 'Infrastructure', pass: 'admin123', actif: true },
  { id: 2, nom: 'Jean Philippe Kouadio', email: 'j.kouadio@sibmci.com', role: 'Admin', direction: 'DSI', service: 'Support Utilisateurs', pass: 'admin123', actif: true },
  { id: 3, nom: 'Support Info', email: 'support@sibmci.com', role: 'Technicien', direction: 'DSI', service: 'Support Utilisateurs', pass: 'tech123', actif: true },
  { id: 4, nom: 'Admin SIBM', email: 'admin@sibmci.com', role: 'Admin', direction: 'DG', service: 'Direction Générale', pass: 'admin123', actif: true }
];

const EQ_DEF = [
  { id: 1, nom: 'LAPTOP-DSI-01', cat: 'LAPTOP', ser: 'SN2021001', mar: 'Dell Latitude', site: 'Siège Abidjan', dir: 'DSI', svc: 'Infrastructure', ass: 'Ephrem TROH', ach: '2021-03-15', stat: 'Actif' },
  { id: 2, nom: 'DESKTOP-DAF-01', cat: 'DESKTOP', ser: 'SN2022002', mar: 'HP EliteDesk', site: 'Siège Abidjan', dir: 'DAF', svc: 'Comptabilité', ass: 'Marie Konan', ach: '2022-06-10', stat: 'Actif' },
  { id: 3, nom: 'PRINTER-DRH-01', cat: 'PRINTER', ser: 'SN2020003', mar: 'Brother MFC', site: 'Siège Abidjan', dir: 'DRH', svc: 'Paie', ass: 'Paul Yao', ach: '2020-01-20', stat: 'Actif' },
  { id: 4, nom: 'SRV-DSI-01', cat: 'Serveur', ser: 'SN2019004', mar: 'Dell PowerEdge', site: 'Siège Abidjan', dir: 'DSI', svc: 'Infrastructure', ass: 'Ephrem TROH', ach: '2019-09-01', stat: 'Actif' },
  { id: 5, nom: 'SRV-DSI-02', cat: 'Serveur', ser: 'SN2020005', mar: 'HP ProLiant', site: 'Siège Abidjan', dir: 'DSI', svc: 'Infrastructure', ass: 'Ephrem TROH', ach: '2020-05-12', stat: 'Actif' },
  { id: 6, nom: 'LAPTOP-DG-01', cat: 'LAPTOP', ser: 'SN2023006', mar: 'Lenovo ThinkPad', site: 'Siège Abidjan', dir: 'DG', svc: 'Direction Générale', ass: 'DG SIBM', ach: '2023-01-10', stat: 'Actif' },
  { id: 7, nom: 'LAPTOP-DC-01', cat: 'LAPTOP', ser: 'SN2022007', mar: 'HP ProBook', site: 'Agence Cocody', dir: 'DC', svc: 'Commerce', ass: 'Ama Séka', ach: '2022-08-20', stat: 'Actif' },
  { id: 8, nom: 'PRINTER-DAF-01', cat: 'PRINTER', ser: 'SN2021008', mar: 'Epson L3150', site: 'Siège Abidjan', dir: 'DAF', svc: 'Budget', ass: 'Service DAF', ach: '2021-11-05', stat: 'Maintenance' },
  { id: 9, nom: 'DESKTOP-DSI-01', cat: 'DESKTOP', ser: 'SN2020009', mar: 'Cisco Desktop', site: 'Siège Abidjan', dir: 'DSI', svc: 'Infrastructure', ass: 'Ephrem TROH', ach: '2020-03-18', stat: 'Actif' },
  { id: 10, nom: 'LAPTOP-DRH-01', cat: 'LAPTOP', ser: 'SN2024010', mar: 'Asus ExpertBook', site: 'Agence Yopougon', dir: 'DRH', svc: 'Formation', ass: 'Alice Bamba', ach: '2024-02-28', stat: 'Actif' },
  { id: 11, nom: 'DESKTOP-DSI-02', cat: 'DESKTOP', ser: 'SN2022011', mar: 'Dell OptiPlex', site: 'Siège Abidjan', dir: 'DSI', svc: 'Développement', ass: 'Kofi Asante', ach: '2022-04-14', stat: 'Actif' },
  { id: 12, nom: 'ONDULEUR-DSI-01', cat: 'Autre', ser: 'SN2019012', mar: 'APC Smart-UPS', site: 'Siège Abidjan', dir: 'DSI', svc: 'Infrastructure', ass: 'Ephrem TROH', ach: '2019-07-22', stat: 'Actif' },
  { id: 13, nom: 'LAPTOP-DAF-01', cat: 'LAPTOP', ser: 'SN2023013', mar: 'HP EliteBook', site: 'Agence Cocody', dir: 'DAF', svc: 'Comptabilité', ass: 'Sophie Bi', ach: '2023-04-10', stat: 'Actif' },
  { id: 14, nom: 'PRINTER-DC-01', cat: 'PRINTER', ser: 'SN2021014', mar: 'Canon iR', site: 'Agence Cocody', dir: 'DC', svc: 'Marketing', ass: 'Yves N\'Goran', ach: '2021-06-15', stat: 'Actif' },
  { id: 15, nom: 'DESKTOP-DRH-01', cat: 'DESKTOP', ser: 'SN2018015', mar: 'HP Compaq', site: 'Siège Abidjan', dir: 'DRH', svc: 'Recrutement', ass: 'Bernadette Kouamé', ach: '2018-03-12', stat: 'Actif' },
  { id: 16, nom: 'LAPTOP-DSI-02', cat: 'LAPTOP', ser: 'SN2024016', mar: 'Lenovo IdeaPad', site: 'Site Bouaké', dir: 'DSI', svc: 'Support Utilisateurs', ass: 'Drissa Coulibaly', ach: '2024-05-20', stat: 'Actif' },
  { id: 17, nom: 'DESKTOP-DAF-02', cat: 'DESKTOP', ser: 'SN2017017', mar: 'Dell Vostro', site: 'Siège Abidjan', dir: 'DAF', svc: 'Trésorerie', ass: 'Joséphine Diomandé', ach: '2017-09-08', stat: 'Actif' },
  { id: 18, nom: 'SRV-COCO-01', cat: 'Serveur', ser: 'SN2020018', mar: 'Dell PowerEdge', site: 'Agence Cocody', dir: 'DSI', svc: 'Infrastructure', ass: 'Ephrem TROH', ach: '2020-10-15', stat: 'Actif' },
  { id: 19, nom: 'ONDULEUR-DSI-02', cat: 'Autre', ser: 'SN2018019', mar: 'APC Back-UPS', site: 'Siège Abidjan', dir: 'DSI', svc: 'Infrastructure', ass: 'Ephrem TROH', ach: '2018-11-20', stat: 'Actif' },
  { id: 20, nom: 'PRINTER-DRH-02', cat: 'PRINTER', ser: 'SN2016020', mar: 'HP LaserJet', site: 'Site Bouaké', dir: 'DRH', svc: 'Paie', ass: 'Karim Touré', ach: '2016-07-14', stat: 'Actif' },
];

module.exports = { SITES_DEF, USERS_DEF, EQ_DEF };
