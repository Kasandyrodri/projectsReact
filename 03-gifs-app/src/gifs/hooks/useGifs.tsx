import { useRef,useState } from 'react';
import type { Gif } from '../interfaces/gif.interface';  
import { getGifsByQuery } from '../actions/get-gifs-by-query.actions';
export const useGifs = () => {
    const[gifs,setGifs]=useState<Gif[]>([]);
    
    const[previuosTerms, setPreviousTerms]=useState<string[]>([])

    const gifsCache = useRef<Record<string, Gif[]>>({});

    const handleTermClicked = async (term: string) => {
    if (gifsCache.current[term]) {
        setGifs(gifsCache.current[term]);
        return;
    }
    
    const gifs = await getGifsByQuery(term);
    setGifs(gifs);
    };
    const handleSearch= async(query:string='')=>{
        const term=query.trim().toLowerCase();
        if(term.length===0) return;
        if(previuosTerms.includes(query)) return;
            
        setPreviousTerms([query,...previuosTerms].splice(0,8))
        const gifs=await getGifsByQuery(query);
        //console.log({gifs})
        setGifs(gifs)

        gifsCache.current[query] = gifs;
        console.log(gifsCache);
    }

    return{
        gifs,
        previuosTerms,

        handleTermClicked,
        handleSearch,
    }
}
