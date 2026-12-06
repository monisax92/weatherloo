import ClearBg from './assets/clear.webp';
import RainyBg from './assets/rainy.webp';
import CloudyBg from './assets/cloudy.webp';
import PartlyCloudyBg from './assets/partlyCloudy.webp';
import SnowyBg from './assets/snowy.webp';
import IcePelletsBg from './assets/icePellets.webp';
import StormyBg from './assets/stormy.webp';
import FoggyBg from './assets/foggy.webp';
import SunnyBg from './assets/sunny.webp';

export const valueInProperUnit =
  (current, isMetric) =>
  (propertyBase, { metric, imperial }) => {
    const propertyFull = `${propertyBase}_${
      isMetric ? metric.key : imperial.key
    }`;
    const unit = isMetric ? metric.unit : imperial.unit;
    return { value: current[propertyFull], unit };
  };

const categoryRules = [
  ['stormy', ['thunder', 'storm']],
  ['icePellets', ['ice pellets']],
  ['snowy', ['snow', 'sleet', 'blizzard']],
  ['rainy', ['rain', 'drizzle']],
  ['foggy', ['mist', 'fog', 'haze']],
  ['partlyCloudy', ['partly cloudy']],
  ['cloudy', ['cloud', 'overcast']],
  ['sunny', ['sunny']],
  ['clear', ['clear']],
];

const getWeatherCategory = (condition) => {
  const desc = condition.toLowerCase();
  const match = categoryRules.find(([, words]) =>
    words.some((word) => desc.includes(word)),
  );
  return match ? match[0] : 'default';
};

const backgrounds = {
  clear: ClearBg,
  rainy: RainyBg,
  cloudy: CloudyBg,
  partlyCloudy: PartlyCloudyBg,
  snowy: SnowyBg,
  icePellets: IcePelletsBg,
  sunny: SunnyBg,
  stormy: StormyBg,
  foggy: FoggyBg,
  default: ClearBg,
};

export function getBackgroundImage(weather) {
  const category = weather
    ? getWeatherCategory(weather.current.condition.text)
    : 'default';

  return backgrounds[category];
}

export const toSavedCity = ({ name, region, country, lat, lon }) => ({
  id: `${lat}-${lon}-${name}`,
  city: name,
  region,
  country,
  lat,
  lon,
});
