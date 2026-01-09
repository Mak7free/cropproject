import React, { useEffect, useState } from 'react';
import Plot from 'react-plotly.js';
import axios from 'axios';
import ChartContainer from '../components/ChartContainer';

const VolatilityPage = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:8000/api/volatility');
                setData(response.data);
            } catch (error) {
                console.error("Error fetching volatility data:", error);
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

    const plotData = [...data].reverse();

    return (
        <div className="space-y-6">
            <ChartContainer
                title="Crop Risks: Yield Volatility"
                description="Top crops by yield coefficient of variation. Higher bars indicate more unstable/risky yields."
            >
                <Plot
                    data={[{
                        x: plotData.map(d => d.volatility_cv),
                        y: plotData.map(d => d.crop_name.charAt(0).toUpperCase() + d.crop_name.slice(1)),
                        type: 'bar',
                        orientation: 'h',
                        marker: {
                            color: plotData.map(d => d.volatility_cv),
                            colorscale: 'Reds', // Keep reds for danger connotation
                            reversescale: false
                        }
                    }]}
                    layout={{
                        autosize: true,
                        plot_bgcolor: 'rgba(0,0,0,0)',
                        paper_bgcolor: 'rgba(0,0,0,0)',
                        font: { color: '#94a3b8', family: 'Inter' },
                        xaxis: {
                            title: 'Coefficient of Variation (%)',
                            gridcolor: '#1e293b'
                        },
                        yaxis: { title: '', automargin: true },
                        margin: { t: 20, r: 20, l: 100, b: 50 }
                    }}
                    useResizeHandler={true}
                    style={{ width: '100%', height: '600px' }}
                    config={{ displayModeBar: false }}
                />
            </ChartContainer>
        </div>
    );
};

export default VolatilityPage;
