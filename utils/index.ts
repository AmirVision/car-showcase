const fetch = require('node-fetch');

const url = 'https://cars-by-api-ninjas.p.rapidapi.com/v1/cars?model=corolla';
const options = {
    method: 'GET',
    headers: {
        'x-rapidapi-key': 'bc46b324acmsh5e4db618817b48dp1a2d4ajsne99862277047',
        'x-rapidapi-host': 'cars-by-api-ninjas.p.rapidapi.com'
    }
};

try {
    const response = await fetch(url, options);
    const result = await response.text();
    console.log(result);
} catch (error) {
    console.error(error);
}