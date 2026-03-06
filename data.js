var APP_DATA = {
  "scenes": [
    {
      "id": "0-entry",
      "name": "Entry",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.034069783343722904,
        "pitch": 0.005019715403332015,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": 0.6338132145425206,
          "pitch": 0.09669375613485087,
          "rotation": 0,
          "target": "1-center"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-center",
      "name": "Center",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.09503676406406392,
        "pitch": -0.02259961785014042,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": 0.8485793201850349,
          "pitch": 0.11810055387826246,
          "rotation": 0,
          "target": "2-premium-section"
        },
        {
          "yaw": -0.8257748914668319,
          "pitch": 0.0200885492001337,
          "rotation": 0,
          "target": "4-cosmetics-section"
        },
        {
          "yaw": 0.02294569129157864,
          "pitch": 0.009543062972930727,
          "rotation": 0,
          "target": "3-earring-section"
        },
        {
          "yaw": 2.923052376817436,
          "pitch": 0.02298296347623996,
          "rotation": 0,
          "target": "0-entry"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-premium-section",
      "name": "Premium Section",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.15062475564572075,
        "pitch": 0.007533205950050359,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": 1.7701776921455146,
          "pitch": 0.034787284514058214,
          "rotation": 0,
          "target": "0-entry"
        },
        {
          "yaw": -1.9924671106490806,
          "pitch": 0.07230285821157878,
          "rotation": 0,
          "target": "3-earring-section"
        },
        {
          "yaw": 2.8959463622333406,
          "pitch": 0.3779313296190008,
          "rotation": 0,
          "target": "1-center"
        },
        {
          "yaw": -2.965411070256497,
          "pitch": 0.07922454244337196,
          "rotation": 0,
          "target": "4-cosmetics-section"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-earring-section",
      "name": "Earring Section",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 3.1132390634879474,
        "pitch": 0.2583750932572535,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": -1.327075234034595,
          "pitch": 0.21249724813552717,
          "rotation": 0,
          "target": "2-premium-section"
        },
        {
          "yaw": -0.11957675093108122,
          "pitch": 0.06603715000596644,
          "rotation": 0,
          "target": "0-entry"
        },
        {
          "yaw": 1.3492534313142261,
          "pitch": 0.27170816209446613,
          "rotation": 0,
          "target": "4-cosmetics-section"
        },
        {
          "yaw": 0.059062930346136966,
          "pitch": 0.6439470232471614,
          "rotation": 0,
          "target": "1-center"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-cosmetics-section",
      "name": "Cosmetics Section",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.2420789481728729,
        "pitch": 0.020094391240458975,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": -1.128970873627523,
          "pitch": 0.12184168889854341,
          "rotation": 0,
          "target": "3-earring-section"
        },
        {
          "yaw": -0.2971190751311461,
          "pitch": 0.1063190923415096,
          "rotation": 0,
          "target": "1-center"
        },
        {
          "yaw": -0.6485610322546247,
          "pitch": 0.056970540387606405,
          "rotation": 0,
          "target": "2-premium-section"
        },
        {
          "yaw": 2.899774005846643,
          "pitch": 0.11020061192181885,
          "rotation": 0,
          "target": "5-pantry"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-pantry",
      "name": "Pantry",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.10449397444574515,
        "pitch": -0.01995265336817198,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": 2.2123621389667854,
          "pitch": 0.1251924396826407,
          "rotation": 1.5707963267948966,
          "target": "4-cosmetics-section"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Kaitharan Jewels Final",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
