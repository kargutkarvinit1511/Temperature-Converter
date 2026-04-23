	function toFahrenheit(){

		let c = document.getElementById("celsius").value;
		
			if( c !== ""){
			
				let f = ( c * 9/5 ) + 32;
			
				document.getElementById("fahrenheit").value=f.toFixed(2);

				}

			}

	function toCelsius(){

		let f = document.getElementById("fahrenheit").value;
		
			if( f !== ""){
			
				let c = ( f - 32 ) * 5/9;
			
				document.getElementById("celsius").value=c.toFixed(2);

				}

			}

	function clearField(){

		document.getElementById("celsius").value="";

		document.getElementById("fahrenheit").value="";

	}
