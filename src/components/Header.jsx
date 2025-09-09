import { Link } from "react-router";

const Header = () => {
	return ( <div className="top-nav">
	<nav style={{display: 'flex', gap: '20px', justifyContent: 'center', padding: '0px 0'}}>
	  <Link to='/'>Home</Link>
	  <Link to='/about'>About</Link>
	</nav>
  </div>  );
}
 
export default Header;