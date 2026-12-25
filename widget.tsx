import {Widget,VStack,useColorScheme} from "scripting"
import {readWeek,summarize} from "./sleep"
import {panel,choice} from "./panel"
async function main(){
 const size=Widget.family==="systemSmall"?0:Widget.family==="systemMedium"?1:2
 const frame=Widget.displaySize
 const glass=Widget.isTransparentMode||Widget.isBlurMode||Widget.isTransparentBackground
 function Content(){
 const scheme=useColorScheme()
 const theme=Storage.get("sleep.theme")
 const night=theme==="dark"||(theme!=="light"&&scheme==="dark")
 const tone=glass?(Storage.get("glass.ink")==="dark"?2:1):night?3:0
 return (<VStack frame={{width:frame.width,height:frame.height}} widgetBackground={glass?"rgba(0,0,0,0)":night?"#151520":"#F9F9FF"}>
 {panel(data,size,choice(size,Widget.parameter||""),frame.width,frame.height,failed,28,tone)}
 </VStack>)
 }
 let failed=false
 const data=await readWeek().catch(()=>{failed=true;return summarize([])})
 Widget.present(<Content/>,{policy:"after",date:new Date(Date.now()+1800000)})
}
main()
