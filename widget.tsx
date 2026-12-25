import {Widget,VStack} from "scripting"
import {readWeek,summarize} from "./sleep"
import {panel,choice} from "./panel"
async function main(){
 const size=Widget.family==="systemSmall"?0:Widget.family==="systemMedium"?1:2
 const frame=Widget.displaySize
 const glass=Widget.isTransparentMode||Widget.isBlurMode||Widget.isTransparentBackground
 const tone=glass?(Storage.get("glass.ink")==="dark"?2:1):0
 let failed=false
 const data=await readWeek().catch(()=>{failed=true;return summarize([])})
 Widget.present(<VStack frame={{width:frame.width,height:frame.height}} widgetBackground={glass?"rgba(0,0,0,0)":"#F9F9FF"}>
 {panel(data,size,choice(size,Widget.parameter||""),frame.width,frame.height,failed,28,tone)}
 </VStack>,{policy:"after",date:new Date(Date.now()+1800000)})
}
main()
