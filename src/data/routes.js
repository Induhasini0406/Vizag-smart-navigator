const busNetwork = {
  "RK Beach": [
    {
      to: "Kailasagiri",
      bus: "28K",
      time: 20,
      via: "Beach Road",
      path: [
        [17.7131, 83.3166],
        [17.7200, 83.3200],
        [17.7300, 83.3300],
        [17.7498, 83.3415]
      ]
    },
    {
      to: "Kailasagiri",
      bus: "999",
      time: 25,
      via: "Siripuram",
      path: [
        [17.7131, 83.3166],
        [17.7150, 83.3100],
        [17.7250, 83.3250],
        [17.7498, 83.3415]
      ]
    },
    {
      to: "Rushikonda",
      bus: "900K",
      time: 30,
      via: "MVP Colony",
      path: [
        [17.7131, 83.3166],
        [17.7250, 83.3250],
        [17.7400, 83.3500],
        [17.7820, 83.3750]
      ]
    }
  ],

  "MVP Colony": [
    {
      to: "RTC Complex",
      bus: "222",
      time: 18,
      via: "Siripuram",
      path: [
        [17.7389, 83.3295],
        [17.7300, 83.3200],
        [17.7288, 83.3031]
      ]
    },
    {
      to: "Rushikonda",
      bus: "999",
      time: 20,
      via: "Beach Road",
      path: [
        [17.7389, 83.3295],
        [17.7500, 83.3500],
        [17.7820, 83.3750]
      ]
    }
  ],

  "RTC Complex": [
    {
      to: "RK Beach",
      bus: "40",
      time: 15,
      via: "Jagadamba",
      path: [
        [17.7288, 83.3031],
        [17.7200, 83.3100],
        [17.7131, 83.3166]
      ]
    }
  ],

  "Rushikonda": [
    {
      to: "RK Beach",
      bus: "900K",
      time: 35,
      via: "Beach Road",
      path: [
        [17.7820, 83.3750],
        [17.7500, 83.3500],
        [17.7250, 83.3250],
        [17.7131, 83.3166]
      ]
    }
  ]
};

export const placeCoords = {
  "RK Beach": [17.7131, 83.3166],
  "Kailasagiri": [17.7498, 83.3415],
  "MVP Colony": [17.7389, 83.3295],
  "RTC Complex": [17.7288, 83.3031],
  "Rushikonda": [17.7820, 83.3750]
};

export const places = Object.keys(placeCoords);

export default busNetwork;