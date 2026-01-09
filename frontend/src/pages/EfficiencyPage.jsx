import React, { useEffect, useState } from 'react';
import Plot from 'react-plotly.js';
import axios from 'axios';
import ChartContainer from '../components/ChartContainer';

const EfficiencyPage = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/efficiency');
                setData(response.data);
            } catch (error) {
                console.error("Error fetching efficiency data:", error);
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

    const states = [...new Set(data.map(d => d.state_name))].sort().reverse();
    const crops = [...new Set(data.map(d => d.crop_name))].sort();

    const z = states.map(state => {
        return crops.map(crop => {
            const entry = data.find(d => d.state_name === state && d.crop_name === crop);
            return entry ? entry.efficiency_score : null;
        });
    });

    return (
        <div className="space-y-6">
            <ChartContainer
                title="Yield Efficiency Scores"
                description="Heatmap comparing state-wise performance against the national average (1.0). Green indicates higher efficiency."
            >
                <Plot
                    data={[{
                        z: z,
                        x: crops.map(c => c.charAt(0).toUpperCase() + c.slice(1)),
                        y: states.map(s => s.toUpperCase()),
                        type: 'heatmap',
                        colorscale: [
                            [0, '#ef4444'],   // Red
                            [0.5, '#f59e0b'], // Amber
                            [1.0, '#10b981']  // Emerald
                        ],
                        zmin: 0,
                        zmax: 2,
                        colorbar: {
                            title: 'Score',
                            tickvals: [0, 1, 2],
                            ticktext: ['0x', '1x (Avg)', '2x+'],
                            tickfont: { color: '#94a3b8' }
                        }
                    }]}
                    layout={{
                        autosize: true,
                        plot_bgcolor: 'rgba(0,0,0,0)',
                        paper_bgcolor: 'rgba(0,0,0,0)',
                        font: { color: '#94a3b8', family: 'Inter' },
                        xaxis: { title: 'Crop', side: 'top' },
                        yaxis: { title: '', automargin: true },
                        margin: { t: 60, r: 20, l: 150, b: 20 }
                    }}
                    useResizeHandler={true}
                    style={{ width: '100%', height: '800px' }}
                    config={{ displayModeBar: false }}
                />
            </ChartContainer>
        </div>
    );
};

export default EfficiencyPage;
