import { useRef } from "react"

export default function Ts4(){
    const videoRef = useRef(null)

    function handlePLay(){
        videoRef.current.play()
    }
    function handlePause(){
        videoRef.current.pause()
    }
    return(<>
            <div style={{marginLeft: '500px'}}>
                <video ref={videoRef} style={{width: "500px" , height: "500px"}} src="video/vid-useRef.mp4"  autoPlay></video>
                <div style={{display: "flex" , justifyContent : "center"}}>
                    <button onClick={handlePLay}>play</button>
                    <button onClick={handlePause}>pause</button>
                </div>
            </div>
        
    </>)
}