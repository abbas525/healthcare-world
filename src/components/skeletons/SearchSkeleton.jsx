import { Skeleton } from "primereact/skeleton";


export default SearchSuggestion = () => {
    return (
       <>
        {[1,2,3,4,5].map((item) => (
            <li className="mb-3">
            <div className="flex items-center">
                <Skeleton shape="circle" size="3rem" className="mr-2"></Skeleton>
                <div style={{ flex: '1' }}>
                    <Skeleton  width="75%" className="mb-2"></Skeleton>
                    <Skeleton  width="25%"></Skeleton>
                </div>
            </div>
        </li>
       ))}
       </>
    )
}