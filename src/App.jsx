import React, { useState, useEffect } from 'react';
import Navigation from './config/Navigation';
import Loader from './Components/Loader'; // Loader ka path apne folder ke hisaab se check kar lein
import './App.css';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Jab tak loader chal raha hai, page ko scroll hone se rokein
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isLoading]);

  return (
    <div>
      {/* Agar Loader chal raha hai, toh sirf Loader dikhao */}
      {isLoading ? (
        <Loader onLoadingComplete={() => setIsLoading(false)} />
      ) : (
        /* Jab Loader khatam ho jaye, tab Navigation (site) dikhao */
        <Navigation />
      )}
    </div>
  );
}

export default App;