from fastapi import FastAPI

app = FastAPI()

chargers = [

    {

        "id": "1",

        "hostName": "Sarah",

        "hostAvatar": "/placeholder.svg",

        "address": "San Jose, CA",

        "distance": 2.4,

        "pricePerKwh": 0.28,

        "chargerType": "Level 2",

        "powerOutput": 7.2,

        "rating": 4.8,

        "reviewCount": 12,

        "amenities": ["Driveway", "WiFi", "Covered"],

        "description": "Reliable Level 2 charger in a quiet neighborhood.",

        "availability": [

            {

                "date": "2026-04-27",

                "slots": [

                    {"time": "9:00 AM", "available": True},

                    {"time": "11:00 AM", "available": False},

                    {"time": "1:00 PM", "available": True},

                    {"time": "3:00 PM", "available": True}

                ]

            },

            {

                "date": "2026-04-28",

                "slots": [

                    {"time": "10:00 AM", "available": True},

                    {"time": "12:00 PM", "available": True},

                    {"time": "2:00 PM", "available": False}

                ]

            }

        ]

    },

    {

        "id": "2",

        "hostName": "Mike",

        "hostAvatar": "/placeholder.svg",

        "address": "Sunnyvale, CA",

        "distance": 1.8,

        "pricePerKwh": 0.21,

        "chargerType": "Level 2",

        "powerOutput": 11,

        "rating": 4.5,

        "reviewCount": 8,

        "amenities": ["Garage", "Fast Charging"],

        "description": "Fast charger available in private garage.",

        "availability": [

            {

                "date": "2026-04-27",

                "slots": [

                    {"time": "8:00 AM", "available": True},

                    {"time": "10:00 AM", "available": True},

                    {"time": "12:00 PM", "available": True}

                ]

            }

        ]

    }

]

@app.get("/")
def home():
    return {"message": "Chargeshare backend is running"}

@app.get("/chargers")
def get_chargers():
    return chargers

@app.get("/chargers/{charger_id}")
def get_charger(charger_id: str):
    for charger in chargers:
        if charger["id"] == charger_id:
            return charger

    return {"error": "Charger not found"}