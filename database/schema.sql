-- Schema for Crop Analytics Database

-- 1. States Table
CREATE TABLE IF NOT EXISTS states (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL
);

-- 2. Districts Table
CREATE TABLE IF NOT EXISTS districts (
    id SERIAL PRIMARY KEY,
    state_id INTEGER REFERENCES states(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    UNIQUE(state_id, name)
);

-- 3. Crops Table (Commodities)
-- Stores normalized crop names (e.g., 'Rice', 'Wheat')
CREATE TABLE IF NOT EXISTS crops (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL
);

-- 4. Crop Statistics Table
-- Stores the annual data for each crop in each district
-- This "Long" format is better for analytical queries than the wide CSV format.
CREATE TABLE IF NOT EXISTS crop_statistics (
    id SERIAL PRIMARY KEY,
    district_id INTEGER REFERENCES districts(id) ON DELETE CASCADE,
    crop_id INTEGER REFERENCES crops(id) ON DELETE CASCADE,
    year INTEGER NOT NULL,
    area_1000_ha NUMERIC(10, 2),        -- Area in 1000 hectares
    production_1000_tons NUMERIC(10, 2), -- Production in 1000 tons
    yield_kg_ha NUMERIC(10, 2),         -- Yield in kg per hectare
    
    -- Ensure we don't have duplicate stats for the same crop/district/year
    UNIQUE(district_id, crop_id, year)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_crop_stats_year ON crop_statistics(year);
CREATE INDEX IF NOT EXISTS idx_crop_stats_crop_id ON crop_statistics(crop_id);
CREATE INDEX IF NOT EXISTS idx_crop_stats_district_id ON crop_statistics(district_id);
