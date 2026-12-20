# House Price Predictor

Интеллектуальная система прогнозирования стоимости квартир на основе CatBoost.

## Задача

Регрессия: предсказание медианной цены за квадратный метр (`prices_50_meter`) по 13 признакам объекта недвижимости.

## Данные

- **Источник:** [cianml/ru-real-estate-geo-temporal-clusters](https://huggingface.co/datasets/cianml/ru-real-estate-geo-temporal-clusters)
- **Объём:** 184 795 объектов
- **Период:** 2024–2025 (цены приведены к 2026 году коэффициентами инфляции)
- **Признаки (13):** `city_name`, `nearest_metro_distance`, `city_center_distance`, `bus_stops`, `house_year_50`, `rooms_50`, `floor_50`, `total_floors_50`, `has_metro`, `renovation_cosmetic`, `renovation_design`, `renovation_euro`, `renovation_no`
- **Целевая переменная:** `prices_50_meter` — медианная цена за м² в кластере

> Датасет, если надо, скачать по ссылке выше.

## Модель

- **Алгоритм:** CatBoostRegressor
- **Гиперпараметры:** `iterations=5000`, `learning_rate=0.10`, `depth=6`, `random_state=42`, `task_type="GPU"`, `early_stopping_rounds=100`
- **Категориальные признаки:** `city_name` (через `cat_features`)
- **Метрики на тесте:** R² = 0.936, MAE = 29 060 руб/м², RMSE = 2 140 077
