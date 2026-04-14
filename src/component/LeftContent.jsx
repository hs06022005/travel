import { MoveUpRight } from "lucide-react";

function LeftContent(){
    return (
        <div className="w-1/4 flex flex-col pt-10 gap-10">
            <div className="flex flex-col items-center gap-5 p-5">
                <h2 className="font-bold">Traveler Segmentation</h2>
                <span>“Based on travel preferences, budget, frequency, and behavior patterns, users are categorized to deliver personalized trip recommendations, optimized itineraries, and seamless travel experiences.”</span>
            </div>
            <div className="font-bold mx-10 pb-5"strokeWidth={3}>
                <MoveUpRight />
        </div>
        </div>
    )
}
export default LeftContent