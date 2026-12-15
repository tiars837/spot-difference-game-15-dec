// Level definitions: which scene to paint, how long the hunt lasts, and where
// each planted difference sits (panel units, 600 by 450). The flag names match
// the variant switches inside the scene painters.

import {
  drawHarbor, drawMarket, drawOrchard, drawObservatory, drawClockmaker,
} from './scenes.js';

export const LEVELS = [
  {
    id: 'harbor',
    name: 'Harbor at Dusk',
    tagline: 'Five things changed while the sun went down.',
    seconds: 150,
    radius: 38,
    hints: 3,
    seed: 1101,
    draw: drawHarbor,
    differences: [
      { flag: 'gull', x: 208, y: 134, label: 'A gull has flown off' },
      { flag: 'beam', x: 522, y: 144, label: 'The lighthouse beam is lit' },
      { flag: 'flag', x: 258, y: 295, label: 'The sailboat lost its flag' },
      { flag: 'window', x: 98, y: 268, label: 'A cottage window lit up' },
      { flag: 'buoy', x: 432, y: 398, label: 'The buoy changed its colours' },
    ],
  },
  {
    id: 'market',
    name: 'Market Morning',
    tagline: 'The stalls opened early; someone rearranged them.',
    seconds: 170,
    radius: 34,
    hints: 3,
    seed: 2202,
    draw: drawMarket,
    differences: [
      { flag: 'lantern', x: 34, y: 268, label: 'A lantern changed colour' },
      { flag: 'fruit', x: 72, y: 286, label: 'Apples became pears' },
      { flag: 'bunting', x: 300, y: 156, label: 'One bunting flag is purple now' },
      { flag: 'sign', x: 300, y: 269, label: 'The sign shows a moon, not a star' },
      { flag: 'pumpkin', x: 70, y: 396, label: 'The top pumpkin is gone' },
      { flag: 'bow', x: 534, y: 360, label: 'The cat is wearing a bow' },
    ],
  },
  {
    id: 'orchard',
    name: 'Orchard Picnic',
    tagline: 'A lazy afternoon, quietly edited.',
    seconds: 190,
    radius: 32,
    hints: 3,
    seed: 3303,
    draw: drawOrchard,
    differences: [
      { flag: 'apple', x: 205, y: 152, label: 'The golden apple vanished' },
      { flag: 'bird', x: 254, y: 202, label: 'The bird turned crimson' },
      { flag: 'kiteBow', x: 440, y: 190, label: 'A kite bow changed colour' },
      { flag: 'butterfly', x: 392, y: 244, label: 'The butterfly turned blue' },
      { flag: 'can', x: 97, y: 363, label: 'The watering can is red now' },
      { flag: 'basket', x: 290, y: 350, label: 'The picnic basket is open' },
      { flag: 'berries', x: 368, y: 392, label: 'One strawberry was eaten' },
    ],
  },
  {
    id: 'observatory',
    name: 'Observatory Hill',
    tagline: 'The night sky is not quite as you left it.',
    seconds: 215,
    radius: 30,
    hints: 3,
    seed: 4404,
    draw: drawObservatory,
    differences: [
      { flag: 'moon', x: 96, y: 80, label: 'The moon filled out' },
      { flag: 'constellation', x: 322, y: 92, label: 'A constellation star went missing' },
      { flag: 'telescope', x: 462, y: 240, r: 44, label: 'The telescope swung around' },
      { flag: 'owl', x: 252, y: 242, label: 'The owl fell asleep' },
      { flag: 'tent', x: 138, y: 396, label: 'The tent flap changed colour' },
      { flag: 'lantern', x: 254, y: 371, label: 'The path lantern went out' },
      { flag: 'kettle', x: 340, y: 408, label: 'A kettle appeared by the fire' },
      { flag: 'window', x: 421, y: 343, label: 'An observatory window went dark' },
    ],
  },
  {
    id: 'clockmaker',
    name: "Clockmaker's Desk",
    tagline: 'Ten small betrayals among the gears.',
    seconds: 240,
    radius: 27,
    hints: 3,
    seed: 5505,
    draw: drawClockmaker,
    differences: [
      { flag: 'clock', x: 178, y: 152, r: 50, label: 'The clock tells a different time' },
      { flag: 'key', x: 302, y: 200, label: 'The brass key is gone' },
      { flag: 'book', x: 426, y: 92, label: 'A book changed its spine' },
      { flag: 'picture', x: 506, y: 185, label: 'The picture shows a heart now' },
      { flag: 'lamp', x: 84, y: 282, label: 'The lamp shade turned amber' },
      { flag: 'candle', x: 252, y: 338, label: 'The candle was snuffed out' },
      { flag: 'gear', x: 332, y: 304, label: 'A gear is missing from the desk' },
      { flag: 'spectacles', x: 366, y: 395, label: 'The spectacles vanished' },
      { flag: 'steam', x: 424, y: 318, label: 'The teapot stopped steaming' },
      { flag: 'catHat', x: 508, y: 348, label: 'The cat is wearing a party hat' },
    ],
  },
];

export function totalDifferences() {
  return LEVELS.reduce((sum, level) => sum + level.differences.length, 0);
}
