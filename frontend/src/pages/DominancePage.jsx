import React, { useEffect, useState } from 'react';
import Plot from 'react-plotly.js';
import axios from 'axios';
import ChartContainer from '../components/ChartContainer';

const DominancePage = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/dominance');
                setData(response.data);
            } catch (error) {
                console.error("Error fetching dominance data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[500px]">
                <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (data.length === 0) return <div>No data available</div>;

    const crops = Object.keys(data[0]).filter(k => k !== 'year' && k !== 'total_area');
    const years = data.map(d => d.year);

    // Premium Layout Colors
    const colors = [
        '#059669', // Emerald 600
        '#10b981', // Emerald 500
        '#34d399', // Emerald 400
        '#0891b2', // Cyan 600
        '#06b6d4', // Cyan 500
        '#22d3ee', // Cyan 400
        '#2563eb', // Blue 600
        '#3b82f6', // Blue 500
    ];

    const traces = crops.map((crop, i) => ({
        x: years,
        y: data.map(d => d[crop]),
        name: crop.charAt(0).toUpperCase() + crop.slice(1),
        stackgroup: 'one',
        mode: 'none',
        fillcolor: colors[i % colors.length],
        type: 'scatter'
    }));

    return (
        <div className="space-y-6">
            <ChartContainer
                title="Crop Dominance Over Time"
                description="Visualizing the shifting landscape of Indian agriculture. Tracks the percentage share of total cultivated area for major crops."
            >
                <Plot
                    data={traces}
                    layout={{
                        autosize: true,
                        plot_bgcolor: 'rgba(0,0,0,0)',
                        paper_bgcolor: 'rgba(0,0,0,0)',
                        font: { color: '#94a3b8', family: 'Inter' },
                        xaxis: {
                            title: 'Year',
                            showgrid: false,
                            linecolor: '#334155'
                        },
                        yaxis: {
                            title: 'Share of Total Area (%)',
                            showgrid: true,
                            gridcolor: '#1e293b',
                            zerolinecolor: '#1e293b',
                            range: [0, 100]
                        },
                        legend: {
                            orientation: 'h',
                            y: -0.2,
                            font: { color: '#cbd5e1' }
                        },
                        margin: { t: 20, r: 20, l: 60, b: 50 },
                        hovermode: 'x unified'
                    }}
                    useResizeHandler={true}
                    style={{ width: '100%', height: '500px' }}
                    config={{ displayModeBar: false }}
                />
            </ChartContainer>
        </div>
    );
};

export default DominancePage;
