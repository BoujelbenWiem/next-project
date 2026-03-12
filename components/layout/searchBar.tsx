
'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';  
import './SearchBar.scss';

const SearchBar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get('q') || '');

  const handleSearch = () => {
    console.log('Search initiated with query:', value);
    
   
    const params = new URLSearchParams();
    
    if (value.trim()) {
      params.set('q', value.trim());
    }
    
    params.set('page', '1');
    
    
    router.push(`/search?${params.toString()}`);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="search-bar">
      <input 
        type="text" 
        placeholder="Search product..." 
        value={value} 
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyPress}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
};

export default SearchBar;