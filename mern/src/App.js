

// import { useEffect, useState } from "react";


// import TextField from '@mui/material/TextField';
// import Button from '@mui/material/Button';
// import Paper from '@mui/material/Paper';
// import HttpsIcon from '@mui/icons-material/Https';
// import OrderTracking from "./OrderTracking";
// import MongoData from "./MongoData";
// import DataSharing from "./DataSharing";



// import './App.css';
// import Navbar from './Navbar';
// import Title from './Title';
// import AmountBox from './AmountBox';
// import CurrencySelect from './CurrencySelect';
// import ResultBox from './ResultBox';





// //get status -use for traking
// //get add .file name -file any change in add to git hub
// //get commit-m message-for local save
// //get branch - list of local branch 
// //get remote-v add url-to push and pull
// //get pull -






// const defaultRates = {
//   USD: 1,
//   INR: 84.5,
//   EUR: 0.92,
//   GBP: 0.79,
//   AUD: 1.52,
//   CAD: 1.39,
//   JPY: 154.0,
//   AED: 3.67,
//   SGD: 1.34
// };

// function App() {
//   const [user, setUser] = useState('');
//   const [darkMode, setDarkMode] = useState(false);
//   const [amount, setAmount] = useState(1);
//   const [fromCurrency, setFromCurrency] = useState('USD');
//   const [toCurrency, setToCurrency] = useState('INR');
//   const [rates, setRates] = useState(defaultRates);

//   useEffect(() => {
//     fetch(`https://exchangerate-api.com{fromCurrency}`)
//       .then((res) => res.json())
//       .then((data) => {
//         if (data && data.rates) {
//           setRates(data.rates);
//         }
//       })
//       .catch((err) => console.log('Using default rates:', err));
//   }, [fromCurrency]);

//   const currencyList = Object.keys(rates);
//   const rate = rates[toCurrency] || 1;
//   const convertedAmount = (amount * rate).toFixed(2);

//   return (
//     <div className={darkMode ? 'page-wrapper dark-theme' : 'page-wrapper'}>
//       <Navbar
//         user={user}
//         setUser={setUser}
//         darkMode={darkMode}
//         setDarkMode={setDarkMode}
//       />

//       <div className="calculator-card">
//         <h2 className="card-title">Currency Converter</h2>
//         <p className="card-subtitle">Check live foreign exchange rates</p>

//         <AmountBox amount={amount} setAmount={setAmount} />

//         <div className="dropdown-row">
//           <CurrencySelect
//             label="From"
//             selectedCurrency={fromCurrency}
//             onChangeCurrency={setFromCurrency}
//             currencyList={currencyList}
//           />

//           <CurrencySelect
//             label="To"
//             selectedCurrency={toCurrency}
//             onChangeCurrency={setToCurrency}
//             currencyList={currencyList}
//           />
//         </div>

//         <ResultBox
//           amount={amount}
//           fromCurrency={fromCurrency}
//           toCurrency={toCurrency}
//           convertedAmount={convertedAmount}
//         />
//       </div>
//     </div>
//   );
// }

// export default App;


// function App() {
//   return (
//   <>
//     {/* <OrderTracking/> */}
//     {/* <MongoData /> */}
//     <DataSharing/>
//   </>
// );

// }

// export default App;


import React, { useState } from "react";
import OrderTracking from "./OrderTracking";
import AdminPage from "./AdminPage";

function App() {
  const [page, setPage] = useState("tracking");

  return (
    <div>
      <div style={{ background: "#2b898c", padding: "15px" }}>
        <button onClick={() => setPage("tracking")} style={{ marginRight: "10px", padding: "8px" }}>
          Customer Tracking
        </button>
        <button onClick={() => setPage("admin")} style={{ padding: "8px" }}>
          Admin Panel
        </button>
      </div>

      {page === "tracking" ? <OrderTracking /> : <AdminPage />}
    </div>
  );
}

export default App;