from catboost import CatBoostRegressor
from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware

model = CatBoostRegressor()
model.load_model('catboost_model.cbm')

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/")
def predict_price(data = Body()):
    features = [
        data["city_name"],
        data["metro_dist"],
        data["center_dist"],
        data["bus_stops"],
        data["house_year"],
        data["rooms"],
        data["floor"],
        data["total_floor"],
        data["has_metro"],
        data["remont_cosm"],
        data["remont_des"],
        data["remont_euro"],
        data["remont_no"]
    ]
    prediction = model.predict(features)
    return prediction
