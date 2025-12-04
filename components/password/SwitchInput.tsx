
interface PropsSwitch {
    title: string
    value: boolean
    handleValue: (e:boolean) => void
}

const SwitchInput = ({ title, value, handleValue }: PropsSwitch) => {
    return (
        <div>
            <label htmlFor={title}>{title}</label>
            <input type="checkbox" name={title} id={title} className="ml-2" checked={value} onChange={e => handleValue(Boolean(e.target.checked))}/>
        </div>
    )
} 

export default SwitchInput