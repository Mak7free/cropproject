from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import psycopg2
from psycopg2.extras import RealDictCursor
import os

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for simplicity in dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db_connection():
    try:
        conn = psycopg2.connect(
            dbname="crop_analytics",
            user="mint",
            password="mint",
            host="localhost"
        )
        return conn
    except Exception as e:
        print(f"Error connecting to DB: {e}")
        raise HTTPException(status_code=500, detail="Database connection failed")

@app.get("/")
def read_root():
    return {"message": "Crop Analytics API is running"}

@app.get("/api/dominance")
def get_dominance():
    conn = get_db_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)
    try:
        # Calculate yearly dominance directly in SQL
        # 1. Total area per year
        # 2. Area per crop per year
        # 3. Share
        query = """
        WITH yearly_total AS (
            SELECT year, SUM(area_1000_ha) as total_area
            FROM crop_statistics
            GROUP BY year
        ),
        crop_yearly AS (
            SELECT 
                cs.year, 
                c.name as crop_name, 
                SUM(cs.area_1000_ha) as crop_area
            FROM crop_statistics cs
            JOIN crops c ON cs.crop_id = c.id
            GROUP BY cs.year, c.name
        )
        SELECT 
            cy.year,
            cy.crop_name,
            (cy.crop_area / NULLIF(yt.total_area, 0)) * 100 as dominance_pct
        FROM crop_yearly cy
        JOIN yearly_total yt ON cy.year = yt.year
        ORDER BY cy.year, cy.crop_name;
        """
        cur.execute(query)
        rows = cur.fetchall()
        
        # Transform for frontend: list of {year, crop1: pct, crop2: pct...}
        data = {}
        for row in rows:
            year = row['year']
            if year not in data:
                data[year] = {'year': year}
            data[year][row['crop_name']] = row['dominance_pct']
            
        return list(data.values())
    finally:
        cur.close()
        conn.close()

@app.get("/api/efficiency")
def get_efficiency():
    conn = get_db_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)
    try:
        # Efficiency = State Avg Yield / National Avg Yield
        query = """
        WITH national_avg AS (
            SELECT crop_id, AVG(yield_kg_ha) as national_yield
            FROM crop_statistics
            GROUP BY crop_id
        ),
        state_avg AS (
            SELECT 
                s.name as state_name,
                cs.crop_id,
                AVG(cs.yield_kg_ha) as state_yield
            FROM crop_statistics cs
            JOIN districts d ON cs.district_id = d.id
            JOIN states s ON d.state_id = s.id
            GROUP BY s.name, cs.crop_id
        )
        SELECT 
            sa.state_name,
            c.name as crop_name,
            (sa.state_yield / NULLIF(na.national_yield, 0)) as efficiency_score
        FROM state_avg sa
        JOIN national_avg na ON sa.crop_id = na.crop_id
        JOIN crops c ON sa.crop_id = c.id
        ORDER BY sa.state_name, c.name;
        """
        cur.execute(query)
        rows = cur.fetchall()
        
        # Transform: {state: {crop1: score, crop2: score ...}}
        # Or list of {state, crop, efficiency} for heatmap
        # For plotly heatmap we might want matrix format or x,y,z
        
        # Let's return a list of objects for flexible usage
        return rows
    finally:
        cur.close()
        conn.close()

@app.get("/api/volatility")
def get_volatility():
    conn = get_db_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)
    try:
        # Volatility = (StdDev / Mean) * 100
        query = """
        SELECT 
            c.name as crop_name,
            (STDDEV(cs.yield_kg_ha) / NULLIF(AVG(cs.yield_kg_ha), 0)) * 100 as volatility_cv
        FROM crop_statistics cs
        JOIN crops c ON cs.crop_id = c.id
        GROUP BY c.name
        ORDER BY volatility_cv DESC;
        """
        cur.execute(query)
        rows = cur.fetchall()
        return rows
    finally:
        cur.close()
        conn.close()

@app.get("/api/production")
def get_production():
    conn = get_db_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)
    try:
        # Total production per State per Year
        query = """
        SELECT 
            s.name as state_name,
            cs.year,
            SUM(cs.production_1000_tons) as total_production
        FROM crop_statistics cs
        JOIN districts d ON cs.district_id = d.id
        JOIN states s ON d.state_id = s.id
        GROUP BY s.name, cs.year
        ORDER BY s.name, cs.year;
        """
        cur.execute(query)
        rows = cur.fetchall()
        return rows
    finally:
        cur.close()
        conn.close()
