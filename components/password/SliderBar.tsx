
interface PropsSlide {
    value: number,
    handleValue: (e: number) => void 
}


const SliderBar = ({value, handleValue}: PropsSlide) => {
    return (
        <div>
            <input type="range" className="w-full" value={value} onChange={(e) => handleValue(Number(e.target.value))} max={30} min={5}/>
        </div>
    )
}

export default SliderBar