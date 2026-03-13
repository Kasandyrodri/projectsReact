interface Props{
    title:string;
    description?:string;

}

export const CustomHeader = ({title,description}:Props) => {
    return (
        /*Custom header ira aqui no implica al gif*/
        <div className='content-center'>
            <h1>{title}</h1>
            {description &&<p>{description}</p>}
        </div>
    )
}
