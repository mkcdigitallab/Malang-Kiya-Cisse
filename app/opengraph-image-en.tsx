import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Malang Kiya Cissé — Full-stack web and mobile developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImageEnglish() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: "space-between", padding: "72px", color: "#eaf7ff",
      background: "radial-gradient(ellipse at 80% 20%, rgba(0,229,255,.2), transparent 38%), radial-gradient(ellipse at 15% 90%, rgba(139,92,246,.2), transparent 40%), #05070f",
      fontFamily: "Arial, sans-serif",
    }}>
      <div style={{display:"flex",alignItems:"center",gap:16,fontSize:22,letterSpacing:8,color:"#9defff"}}>
        <div style={{width:54,height:54,border:"2px solid #00e5ff",borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,color:"#fff"}}>MKC</div>
        <span>DEVELOPER PORTFOLIO</span>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:18}}>
        <div style={{fontSize:68,fontWeight:800,letterSpacing:-3,lineHeight:1.08}}>Malang Kiya Cissé</div>
        <div style={{fontSize:32,color:"#b8d9ee"}}>Full-stack web & mobile developer</div>
        <div style={{fontSize:20,color:"#00e5ff",letterSpacing:4}}>PROJECTS · TECHNOLOGIES · ENGINEERING</div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:18,color:"#8ba9c3"}}>
        <span>mkcdigitallab</span><span>Interactive portfolio</span>
      </div>
    </div>,
    size
  );
}
