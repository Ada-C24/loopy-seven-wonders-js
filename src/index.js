import axios from 'axios';

// Be sure to store your API key in a .env file.
// The .env.sample file shows the required format.
// The package.json has been configured to load the .env file
// when using `npm start`.
// To run a script other than this `index.js` file, we need to start node
// from the project root like
// `node --env-file=.env path/to/script.js`
// (This will be useful for running the solutions.)
const API_KEY = process.env.api_key;

// Alternatively, we can use the `dotenv` package to load the .env file
// const dotEnv = require('dotenv');

// dotEnv.config(); // Load variables from .env
// const API_KEY = process.env.API_KEY; // Access the API_KEY from .env file

// single location call example
const placeName = 'Great Wall of China';

// Endpoint documentation: https://docs.locationiq.com/reference/search
const BASE_URL = 'https://us1.locationiq.com/v1/search';

const wonders = [
  'Great Wall of China',
  'Petra',
  'Colosseum',
  'Chichen Itza',
  'Machu Picchu',
  'Taj Mahal',
  'Christ the Redeemer',
];

// more details about the config structure:
// https://github.com/axios/axios#request-config

// Make a single API call to retrieve the latitude and longitude of
// the Great Wall of China. We'll use this to form the basis of our
// solutions.

// Iterated over wonders
// Called API with wonder
// Add the result to final structure

// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises#creating_a_promise_around_an_old_callback_api
const wait = (ms) => {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
};


// input: placeName: string
// returns: Promise<Location{}>
const getLatLonForLocation = (placeName) => {

  return axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: placeName,
      format: 'json',
    },
  })
    .then(response => {
      const { lat, lon } = response.data[0];
      return { lat, lon };
    });
};

// input: places: string[]
// returns: Promise<Result{}>
const getLatLonForLocations = (listOfPlaceNames) => {
  // result
  const result = {};
  let promise = Promise.resolve();

  // for each wonder
  for (const name of listOfPlaceNames) {
    promise = promise.then(() => {
      return getLatLonForLocation(name);
    })
      .then(loc => {
        // add result to final structure
        result[name] = loc;
        return;
      }).then(() => wait(500));
  }

  return promise.then(() => {
    return result;
  });
};

getLatLonForLocations(wonders)
  .then(result => console.log(result))
  .catch(error => console.log(error));

const getLatLonForLocationsAsync = async (listOfPlaceNames) => {
  const result = {};

  for (const name of listOfPlaceNames) {
    const coords = await getLatLonForLocation(name);
    result[name] = coords;

    await wait(500);
  }

  return result;
};

// getLatLonForLocationsAsync(wonders)
//   .then(result => console.log(result))
//   .catch(error => console.log(error));



// getLatLonForLocation(placeName)
//   .then((result) => console.log(result))
//   .catch(error => {
//     console.log(error);
//   });