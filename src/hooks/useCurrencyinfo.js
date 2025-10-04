import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    // ✅ Dummy data for testing
    const dummyData = {
      usd: { inr: 83.5, eur: 0.91, pkr: 278.0 },
      inr: { usd: 0.012, eur: 0.011, pkr: 3.34 },
      pkr: { usd: 0.0036, inr: 0.30, eur: 0.0032 },
    };

    // Simulate async API call with setTimeout
    const timer = setTimeout(() => {
      setData(dummyData[currency] || {});
    }, 500);

    // Cleanup
    return () => clearTimeout(timer);
  }, [currency]);

  console.log("Currency Data:", data);
  return data;
}

export default useCurrencyInfo;
