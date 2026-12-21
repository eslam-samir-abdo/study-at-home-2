import UseToggle from "./Ex6"

export default function Ex7(){
    const [open,toggle] = UseToggle()
    
    return(<>
        <div>
            <button onClick={toggle}>menu</button>
            {open && <p>Home - About - Contact</p>}
        </div>
    </>)
}