
import { PreviousSearches } from './gifs/PreviousSearches'
import { GifList } from './gifs/components/GifList'

import { CustomHeader } from './shared/components/CustomHeader'
import { SearchBar } from './shared/components/SearchBar'
import { useGifs } from './gifs/hooks/useGifs'


export const GifsApp = () => {

    const {gifs,previuosTerms,handleTermClicked,handleSearch}=useGifs()
    
    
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
