import UseToggle from "./Ex6"

export default function Ex8(){
    const [answer , toggle] = UseToggle()
    
    return(<>
        <div>
            <button onClick={toggle}>Show Answer</button>
            {answer && <p>React is a Js library</p>}
        </div>
    </>)
}