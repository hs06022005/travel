import LeftContent from "./LeftContent"
import RightContent from "./RightContent"
function Content(props){
    return (
        <div className="flex text-center justify-between px-10 py-5 gap-10 min-h-screen">
            <LeftContent />
            <RightContent Data={props.Data}/>
        </div>
    )
}
export default Content