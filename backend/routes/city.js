const { getCityData, getCitysData } = require('../src/db');

async function getCity() {
    const result = await getCitysData();
    return result
}

async function getCityInfo(city) {
    city = city.toLowerCase();
    const cityInfo = await getCityData(city);
    return cityInfo
}

module.exports = { getCityInfo, getCity };