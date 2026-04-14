import Bg from "./RCont_bg"
function RightContent(props){
    console.log("Data:", props.Data)
    return (
        <div className="w-3/4 overflow-x-auto flex flex-nowrap px-4 py-4 scrollbar-hide gap-5">
                {   
                    props.Data.map(function(elem,index){
                    return <Bg key={index} img={elem.img} place={elem.place} text={elem.text} tag={elem.tag} idx={index}/>
                    }   
                    )
                }   
        </div>
    )
}
export default RightContent