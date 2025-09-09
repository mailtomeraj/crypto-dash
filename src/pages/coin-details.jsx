import { Link, useParams } from "react-router"

import { useEffect, useState } from "react";
import CoinChart from "../components/CoinChart";
const API_URL = import.meta.env.VITE_COIN_API_URL;

const CoinDetailsPage = () => {
  	  const { id } = useParams();
	  const [coin, setCoin] = useState(null);
	  const [loading, setLoading] = useState(true);
	  const [error, setError] = useState(null);	

	  useEffect(() => {
	    const fetchCoin = async () => {
	      try {	
			  const response = await fetch(`${API_URL}/${id}`);
			  				if (!response.ok) {
		      throw new Error('Network response was not ok');
							}
							const data = await response.json();
							
							setCoin(data);
	      } catch (error) {
	        setError(error.message);
	      } finally {
	        setLoading(false);
	      }		
		};
	    fetchCoin();	  
	  }, [id]);

	return (
	<div className="coin-details-container">
		<Link to="/" style={{ textDecoration: 'none', color: 'blue', marginBottom: '20px', display: 'inline-block' }}>&larr; Back to Home</Link>
		<h1 className="coins-details-title">
			{coin ?`${coin.name} (${coin.symbol.toUpperCase()})` : 'Coin Details'}
		</h1>
	{loading && <p>Loading...</p>}	
	{error && <p>Error: {error}</p>}
	{
!loading && !error && (
	<>
	<img src={coin.image.large}  alt={coin.name}  className="coin-details-image"/>
    <p>{coin.description.en ? coin.description.en.split('. ')[0] + '.' : 'No description available.'}</p>
	</>
)
	}
		{coin && (<div className="coin-details">
		{/* <h1 style={{display:"flex", gap:10}}>
		<img src={coin.image.large} style={{width:50, height:50}}/> {coin.name} ({coin.symbol.toUpperCase()})</h1> */}
		<div className="coin-details-info">
		<h3>Rank: #{coin.market_cap_rank}</h3>
		<h3>Current Price: ${coin.market_data.current_price.usd.toLocaleString()}</h3>
		<h4 style={{marginTop:20}}>Market Cap: ${coin.market_data.market_cap.usd.toLocaleString()}</h4>
		<h4>24h High: ${coin.market_data.high_24h.usd.toLocaleString()}</h4>
		<h4>24h Low: ${coin.market_data.low_24h.usd.toLocaleString()}</h4>		
		<h4>Price Change 24h: <span className={coin.market_data.price_change_percentage_24h >= 0 ? 'positive' : 'negative'}>
		  {coin.market_data.price_change_percentage_24h.toFixed(2)}%
		</span></h4>
		<h4>Circulating Supply : {coin.market_data.circulating_supply ? coin.market_data.circulating_supply.toLocaleString() : 'N/A'} / {coin.market_data.total_supply ? coin.market_data.total_supply.toLocaleString() : 'N/A'}</h4>
        <h4>Max Supply: {coin.market_data.max_supply ? coin.market_data.max_supply.toLocaleString() : 'N/A'}</h4>

			<h4>All-time High: ${coin.market_data.ath.usd.toLocaleString()} { new Date(coin.market_data.ath_date.usd).toLocaleDateString()}</h4>
			<h4>All-time Low: ${coin.market_data.atl.usd.toLocaleString()} { new Date(coin.market_data.atl_date.usd).toLocaleDateString()}</h4>
		<h4>Country Origin: {coin.country_origin || 'N/A'}</h4>
			<h4>Last updated : {new Date(coin.last_updated).toLocaleString()}</h4>
			<CoinChart coinId={coin.id} />
		<h4>Blockchain Site: {coin.links.blockchain_site[0] ? <a href={coin.links.blockchain_site[0]} target="_blank" rel="noopener noreferrer">{coin.links.blockchain_site[0]}</a> : 'N/A'}</h4>
		<h4>Website: <a href={coin.links.homepage[0]} target="_blank" rel="noopener noreferrer">{coin.links.homepage[0]}</a></h4>

		</div>
		{coin.categories.length > 0 && (<div className="coin-categories"> Categories:
		{coin.categories.join(', ')}	
	</div>)}
					</div>)}	
	</div>  );
}
 
export default CoinDetailsPage;