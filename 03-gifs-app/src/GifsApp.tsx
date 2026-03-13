import React, { useState } from 'react'

import { PreviousSearches } from './gifs/PreviousSearches'
import { GifList } from './gifs/components/GifList'

import { CustomHeader } from './shared/components/CustomHeader'
import { SearchBar } from './shared/components/SearchBar'

import { getGifsByQuery } from './gifs/actions/get-gifs-by-query.actions'
import type {Gif} from './gifs/interfaces/gif.interface'



export const GifsApp = () => {

    const[gifs,setGifs]=useState<Gif[]>([]);

    const[previuosTerms, setPreviousTerms]=useState<string[]>([])
    const handleTermClicked=(term:string)=>{
        console.log({term})
    }

    const handleSearch= async(query:string='')=>{
        const term=query.trim().toLowerCase();
        if(term.length===0) return;
        if(previuosTerms.includes(query)) return;
        
        setPreviousTerms([query,...previuosTerms].splice(0,8))
        const gifs=await getGifsByQuery(query);
        //console.log({gifs})
        setGifs(gifs)
    }
    
    return (
        <>
        {/*Header*/ }
        <CustomHeader title="Buscador de Gifs" description='Descubre y comparte el Gif Perfecto!!!'/>
        
        
        {/*Search*/ }
        <SearchBar placeholder="Busca lo que quieras..."
            onQuery={handleSearch}
        />
        {/*Busquedas previas*/ }
        <PreviousSearches searches={previuosTerms} 
        onLabelClicked={handleTermClicked}/>

        {/*Gifs*/ }
        {/*GifList*/}
        <GifList gifs={gifs}/>
        </>
    )
}
