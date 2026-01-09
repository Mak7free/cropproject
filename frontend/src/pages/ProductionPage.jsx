import React, { useEffect, useState } from 'react';
import Plot from 'react-plotly.js';
import axios from 'axios';
import ChartContainer from '../components/ChartContainer';

const ProductionPage = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/production');
                setData(response.data);
            } catch (error) {
                console.error("Error fetching production data:", error);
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

    const years = [...new Set(data.map(d => d.year))].sort();
    const states = [...new Set(data.map(d => d.state_name))].sort().reverse();

    const z = states.map(state => {
        return years.map(year => {
            const entry = data.find(d => d.state_name === state && d.year === year);
            return entry ? entry.total_production : 0;
        });
    });

    return (
        <div className="space-y-6">
            <ChartContainer
                title="Production Evolution"
                description="Heatmap tracing total agricultural output (1000 Tons) by state over the years."
            >
                <Plot
                    data={[{
                        z: z,
                        x: years,
                        y: states.map(s => s.toUpperCase()),
                        type: 'heatmap',
                        colorscale: 'Viridis',
                        colorbar: {
                            title: 'Tons (k)',
                            tickfont: { color: '#94a3b8' }
                        }
                    }]}
                    layout={{
                        autosize: true,
                        plot_bgcolor: 'rgba(0,0,0,0)',
                        paper_bgcolor: 'rgba(0,0,0,0)',
                        font: { color: '#94a3b8', family: 'Inter' },
                        xaxis: { title: 'Year' },
                        yaxis: { title: '', automargin: true },
                        margin: { t: 20, r: 20, l: 150, b: 50 },
                        hovermode: 'closest'
                    }}
                    useResizeHandler={true}
                    style={{ width: '100%', height: '800px' }}
                    config={{ displayModeBar: false }}
                />
            </ChartContainer>
        </div>
    );
};

export default ProductionPage;
