const { PrismaClient } = require('@prisma/client');

let UPDATE = false

const prisma = new PrismaClient();

async function dataUpdater() {
  UPDATE = true
  try {
    const citys = await getCity();
    if (!citys) return console.warn('initApi: getCity returned no data');
    for (const city of citys) {
      const bikeStations = await getBikeStationInfo(city.nom)
      city['bikeStations'] = bikeStations.length
      await importCity(city);
    }
    await prisma.dbUpdate.create({
      data: {},
    })
    UPDATE = false
  } catch (err) {
    console.error('initApi error:', err);
  }
}

async function importCity(cityData) {
    await prisma.city.upsert({
        where: { code: cityData.code},
        update: {
          name: cityData.nom ? cityData.nom : null,
          region: cityData.region?.nom ? cityData.region.nom : null,
          departement: cityData.departement?.nom ? cityData.departement.nom : null,
          population: typeof cityData.population === 'number' ? cityData.population : 0,
          longitude: (cityData.centre && cityData.centre.coordinates && typeof cityData.centre.coordinates[0] === 'number') ? cityData.centre.coordinates[0] : null,
          latitude: (cityData.centre && cityData.centre.coordinates && typeof cityData.centre.coordinates[1] === 'number') ? cityData.centre.coordinates[1] : null,
          bikeStations: typeof cityData.bikeStations === 'number' ? cityData.bikeStations : 0,
        },
        create: {
            code: cityData.code ? cityData.code : null,
            name: cityData.nom ? cityData.nom : null,
            region: cityData.region?.nom ? cityData.region.nom : null,
            departement: cityData.departement?.nom ? cityData.departement.nom : null,
            population: typeof cityData.population === 'number' ? cityData.population : 0,
            longitude: (cityData.centre && cityData.centre.coordinates && typeof cityData.centre.coordinates[0] === 'number') ? cityData.centre.coordinates[0] : null,
            latitude: (cityData.centre && cityData.centre.coordinates && typeof cityData.centre.coordinates[1] === 'number') ? cityData.centre.coordinates[1] : null,
            bikeStations: typeof cityData.bikeStations === 'number' ? cityData.bikeStations : 0,
          }
    })
}

async function getCity() {
    const apiUrl = 'https://geo.api.gouv.fr/communes?fields=code,nom,codesPostaux,departement,region,surface,population,type,centre';
      try {
          const response = await fetch(apiUrl);
          if (!response.ok) {
              throw new Error(`Response status: ${response.status}`);
          }
          return await response.json();
      } catch (error) {
          console.error('Error fetching city info:', error);
          return null;
      }
}

async function getBikeStationInfo(city) {
  const valid = ['amiens', 'cergy-pontoise', 'creteil', 'lyon', 'marseille', 'mulhouse', 'nancy', 'nantes', 'rouen', 'toulouse'];
  city = city.toLowerCase();
  if (!valid.includes(city)) return [];

  const apiUrl = `https://developer.jcdecaux.com/rest/vls/stations/${city}.json`;
  try {
      const response = await fetch(apiUrl);
      if (!response.ok) {
          return []
      }
      const data = await response.json();
      if (response.status == 200 ) {
        return data;
      } else {
        return [];
      }
  } catch (error) {
      console.error('Error fetching bike info:', error);
      return [];
  }
}


async function olderThanOneMonth() {
  const updateData = await prisma.dbUpdate.findFirst({orderBy: {createdAt: 'desc'}})
  const date = updateData ? updateData.createdAt : null;
  if (!date) return true;
  const ms = 30 * 24 * 60 * 60 * 1000;
  return Date.now() - new Date(date).getTime() > ms;
}

async function getCitysData() {
  let citys = await prisma.city.findMany();

  if (citys.length === 0 && !UPDATE) {
    console.log('No city data found, updating database...');
    await dataUpdater();
    citys = await prisma.city.findMany();
  }

  if (await olderThanOneMonth() && !UPDATE) {
    dataUpdater();
  }

  return citys || [];
}

async function getCityData(cityName) {
  if (!cityName) return null;
  const name = String(cityName).trim();

  let city = await prisma.city.findFirst({ where: { name } });

  if (!city && !UPDATE) {
    await dataUpdater();
    city = await prisma.city.findFirst({ where: { name } });
  }

  if (await olderThanOneMonth() && !UPDATE) {
    dataUpdater();
  }

  return city || null;
}

module.exports = { dataUpdater, getCityData, getCitysData };
