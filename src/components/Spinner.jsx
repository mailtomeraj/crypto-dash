import { BarLoader } from "react-spinners";

const cssOverride = {
  display: "block",
  margin: "0 auto",
  borderColor: "red",
};

const Spinner = ({color = 'blue', size = '150'}) => {
	return ( <div>
		<BarLoader 
		 color = {color}
		 loading = {true}
		 width = {size}
		 cssOverride = {cssOverride}
		 height = {4}
		 aria-label = "Loading Spinner"
		 data-testid = "loader"	
		/>		
	</div> );
}
 
export default Spinner;