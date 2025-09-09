import { Line } from "react-chartjs-2";
const API_URL = import.meta.env.VITE_COIN_API_URL;
import { Chart as ChartJS,
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend,
	TimeScale	
 } from 'chart.js';
 import 'chartjs-adapter-date-fns';
import { useEffect, useState } from "react";

ChartJS.register(
	CategoryScale,
	LinearScale, PointElement,
	LineElement,
	Title,
	Tooltip,
	Legend,
	TimeScale
);




const CoinChart = ({coinId}) => {
	const [chartData, setChartData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);	

	useEffect(() => {
		const fetchChartData = async () => {
			try {
				const response = await fetch(`${API_URL}/${coinId}/market_chart?vs_currency=usd&days=30&interval=daily`);
				if (!response.ok) {
					throw new Error('Network response was not ok');
				}			
				const data = await response.json();
				console.log(data);
				// Transform data to fit Chart.js format
				const formattedData = {
					labels: data.prices.map(price => new Date(price[0])),
					datasets: [
						{
							label: 'Price in USD',
							data: data.prices.map(price => price[1]),
							borderColor: 'rgba(75, 192, 192, 1)',
							backgroundColor: 'rgba(75, 192, 192, 0.2)',
							tension: 0.1,
							fill: true,
							pointRadius: 0,
							borderWidth: 2,
							hoverRadius: 5,
							hoverBorderWidth: 3,
							hoverBackgroundColor: 'rgba(75, 192, 192, 0.4)',
							spanGaps: true,
							yAxisID: 'y',
							xAxisID: 'x',
							showLine: true,
							lineTension: 0.2,
							pointHoverBackgroundColor: 'rgba(75, 192, 192, 1)',
							pointHoverBorderColor: 'rgba(75, 192, 192, 1)',
						}	
					]
				};
				setChartData(formattedData);
			} catch (error) {
				setError(error.message);
			} finally {
				setLoading(false);
			}			
		};
		fetchChartData();
	}, [coinId]);

	return ( <>
		{loading && <p>Loading chart...</p>}
		{error && <p>Error loading chart: {error}</p>}
		{chartData && (<div className="chart-container">
			<Line 
				data={chartData}		
				options={{
					responsive: true,
					plugins: {
						legend: {
							position: 'top',
						},
						title: {
							display: true,
							text: 'Price Chart (Last 30 Days)',
							font: {
								size: 18
							}
						},
						tooltip: {
							mode: 'index',
							intersect: false,	
							callbacks: {
								label: function(context) {
									return `$${context.parsed.y.toLocaleString()}`;
								}	
							}
						}
					},
					scales: {
						x: {
							type: 'time',
							time: {


								unit: 'day',
								tooltipFormat: 'PP',
								displayFormats: {	
									day: 'MMM d'
								}
							},
							title: {	
								display: true,
								text: 'Date'
							},
							grid: {
								display: false
							}
						},
						y: {	
							title: {
								display: true,
								text: 'Price in USD'
							},	
							grid: {
								color: 'rgba(200, 200, 200, 0.2)'
							},
							beginAtZero: false,
							ticks: {
								callback: function(value) {
									return `$${value.toLocaleString()}`;
								}
							}
						}
					},
					interaction: {

						mode: 'nearest',
						axis: 'x',
						intersect: false		
					}
				}} 
			/>
		</div>)}
	
	</> );
}
 
export default CoinChart;