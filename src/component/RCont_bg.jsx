function Bg(props){
    return (
        <div className=" bg-cover bg-center relative shrink-0 overflow-hidden h-130 w-60 rounded-2xl flex items-end p-4 text-white "
        style={{ backgroundImage: `url(${props.img})` }}>
            <div className="absolute top-4 left-4 px-4 py-2 flex items-center gap-2 bg-white text-black rounded-full shadow-md font-semibold whitespace-nowrap">
                <span>{props.idx + 1}</span>
                <span>{props.place}</span>
            </div>
            <div className="text-white text-sm leading-relaxed pb-20 font-bold ">
                <h3>{props.text}</h3>
            </div>
            <div className="absolute px-3 py-1 rounded-full shadow-md">
                <button className="w-full  bg-blue-500 text-white px-4 py-2 rounded-full shadow-md flex justify-between items-center">
                    <span>{props.tag}</span>
                </button>
            </div>
        </div>
    )
}
export default Bg