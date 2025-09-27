// Api key :- AIzaSyCRf0OqURaHaJkz97TrkZnlPUR7HyjZNFM
// Search Engine id :- e2b277a0f036c4d52

import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

import './App.css';
import Home from './components/HomeScreen';
import SearchScreen from './components/SearchScreen';
import { searchData } from './api/googleSearch';
import VoiceSearch from './components/VoiceSearch';
import { recognition }  from './api/voiceRecognition';

function App() {

  const history = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [googleData, setGoogleData] = useState({});
  const [voiceSearch, setVoiceSearch] = useState(false);

  const setSearch = async (term) => {
    setSearchTerm(term);
    const data = await searchData(term);
    setGoogleData(data);
    history('/search');
  }

  const openVoiceSearch = () => {
    setVoiceSearch(true);
    recognition.start();
    recognition.onresult = (event) => {
      // const result = event.results[0][0].transcript;
      // console.log(result);
      console.log(event);
    } 
  }

  const closeVoiceSearch = () => {
    setVoiceSearch(false);
    recognition.stop();
  }

  return (
    <div className="App">
      {
        voiceSearch?(<VoiceSearch closeVoiceSearch={closeVoiceSearch} />):null
      }
      <Routes>
        <Route path={'/'} element={<Home setSearch={setSearch} openVoiceSearch={openVoiceSearch} />} />
        {
          searchTerm !== "" ? (
            <Route
              path={'/search'}
              element={<SearchScreen setSearch={setSearch} searchTerm={searchTerm} googleData={googleData} openVoiceSearch={openVoiceSearch} />}
            />
          ) : null
        }
        history('/');
      </Routes>
    </div>
  );
}

export default App;
