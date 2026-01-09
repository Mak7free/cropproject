
import pandas as pd
import psycopg2
import os

# Database Connection
try:
    conn = psycopg2.connect(
        dbname="crop_analytics",
        user="mint",
        password="mint",
        host="localhost"
    )
    cur = conn.cursor()
    print("Database connection successful.")
except Exception as e:
    print(f"Error connecting to database: {e}")
    exit(1)

# File Path
csv_path = 'area_production_yield_data_clean.csv'

if not os.path.exists(csv_path):
    print(f"Error: CSV file not found at {csv_path}")
    exit(1)

# Read CSV
try:
    df = pd.read_csv(csv_path)
    print(f"Loaded CSV with {len(df)} rows.")
except Exception as e:
    print(f"Error reading CSV: {e}")
    exit(1)

# 1. Populate States
states = df['state_name'].unique()
print(f"Found {len(states)} unique states.")

state_map = {} # name -> id
for state in states:
    try:
        cur.execute("INSERT INTO states (name) VALUES (%s) ON CONFLICT (name) DO NOTHING RETURNING id;", (state,))
        result = cur.fetchone()
        if result:
            state_map[state] = result[0]
        else:
            cur.execute("SELECT id FROM states WHERE name = %s;", (state,))
            state_map[state] = cur.fetchone()[0]
    except Exception as e:
        print(f"Error inserting state {state}: {e}")
        conn.rollback()

conn.commit()
print("States table populated.")

# 2. Populate Districts
# Need to link districts to states. Assuming district names are unique within a state.
districts = df[['state_name', 'dist_name']].drop_duplicates()
print(f"Found {len(districts)} unique districts.")

district_map = {} # (state_id, district_name) -> id

for _, row in districts.iterrows():
    state_name = row['state_name']
    dist_name = row['dist_name']
    state_id = state_map[state_name]
    
    try:
        cur.execute(
            "INSERT INTO districts (state_id, name) VALUES (%s, %s) ON CONFLICT (state_id, name) DO NOTHING RETURNING id;",
            (state_id, dist_name)
        )
        result = cur.fetchone()
        if result:
            district_map[(state_id, dist_name)] = result[0]
        else:
            cur.execute("SELECT id FROM districts WHERE state_id = %s AND name = %s;", (state_id, dist_name))
            district_map[(state_id, dist_name)] = cur.fetchone()[0]
    except Exception as e:
        print(f"Error inserting district {dist_name} in {state_name}: {e}")
        conn.rollback()

conn.commit()
print("Districts table populated.")

# 3. Identify Crops and Populate Crops Table
# The CSV assumes columns like 'rice_area', 'wheat_production', etc.
# We need to extract crop names from these columns.
all_columns = df.columns.tolist()
crop_names = set()

# Strategy: Find all columns ending in '_area_(1000_ha)' or similar, and extract the prefix.
for col in all_columns:
    if '_area_(1000_ha)' in col:
        crop_name = col.replace('_area_(1000_ha)', '')
        crop_names.add(crop_name)

print(f"Identified {len(crop_names)} crops: {crop_names}")

crop_map = {} # crop_name -> id
for crop in crop_names:
    try:
        cur.execute("INSERT INTO crops (name) VALUES (%s) ON CONFLICT (name) DO NOTHING RETURNING id;", (crop,))
        result = cur.fetchone()
        if result:
            crop_map[crop] = result[0]
        else:
            cur.execute("SELECT id FROM crops WHERE name = %s;", (crop,))
            crop_map[crop] = cur.fetchone()[0]
    except Exception as e:
        print(f"Error inserting crop {crop}: {e}")
        conn.rollback()

conn.commit()
print("Crops table populated.")

# 4. Populate Crop Statistics
# This requires melting the dataframe or iterating carefully.
# Iterating is slower but safer for normalization logic if the melted frame is huge.
# Given 16k rows x ~25 cols, melting is cleaner.

stats_count = 0 

for index, row in df.iterrows():
    state_name = row['state_name']
    dist_name = row['dist_name']
    year = int(row['year'])
    
    state_id = state_map.get(state_name)
    dist_id = district_map.get((state_id, dist_name))
    
    if not dist_id:
        continue # Should not happen

    for crop in crop_names:
        area_col = f"{crop}_area_(1000_ha)"
        prod_col = f"{crop}_production_(1000_tons)"
        yield_col = f"{crop}_yield_(kg_per_ha)"
        
        area = row.get(area_col, 0)
        prod = row.get(prod_col, 0)
        yld = row.get(yield_col, 0)
        
        # Handle NaN/None
        if pd.isna(area): area = 0
        if pd.isna(prod): prod = 0
        if pd.isna(yld): yld = 0
        
        # Only insert if there's actual data (area > 0)
        if area > 0:
            crop_id = crop_map[crop]
            try:
                cur.execute(
                    """
                    INSERT INTO crop_statistics (district_id, crop_id, year, area_1000_ha, production_1000_tons, yield_kg_ha)
                    VALUES (%s, %s, %s, %s, %s, %s)
                    ON CONFLICT (district_id, crop_id, year) DO UPDATE 
                    SET area_1000_ha = excluded.area_1000_ha,
                        production_1000_tons = excluded.production_1000_tons,
                        yield_kg_ha = excluded.yield_kg_ha;
                    """,
                    (dist_id, crop_id, year, area, prod, yld)
                )
                stats_count += 1
            except Exception as e:
                print(f"Error inserting stats for {crop} in {dist_name} {year}: {e}")
                conn.rollback()

    if index % 1000 == 0:
        print(f"Processed {index} rows...")
        conn.commit()

conn.commit()
print(f"Total stats records inserted: {stats_count}")

cur.close()
conn.close()
print("Seeding complete.")
