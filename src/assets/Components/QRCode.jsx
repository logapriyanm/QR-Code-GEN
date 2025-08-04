import { useState } from 'react';


const QRCode = () => {
    const [img, setImg] = useState("");
    const [loading, setLoading] = useState(false);
    const [qrData, setQrData] = useState("https://www.youtube.com/");
    const [qrSize,setQrSize] = useState("150");
    async function Generate (){
        setLoading(true);
        try{
            const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
            setImg(url);
         } catch (error){
            console.error("Error generating QR code",error);
          }finally{
            setLoading(false);
          }
    }
    function Download (){
        fetch(img).then((response)=>response.blob())
        .then((blob)=>{
            const link = document.createElement("a");
            link.href=URL.createObjectURL(blob);
            link.download = "code.png";
            document.body.appendChild(link); 
            link.click();
            document.removeChild(link);
        }).catch((error)=>{
            console.error("Error downloading QR code",error);
        });
    }
    
    return (
        <div className="app-container" >
            <h1>QR Code Generator</h1>
            {loading && <p>Please Wait</p>}
           {img &&  <img src={img} alt="QR code" />}
            <div>
                <label htmlFor="dataInput" className="input-label">Data for QR Code:</label>
                <input type="text" id="dataInput" value={qrData} placeholder="Enter Data for QR Code" onChange={(e)=>setQrData(e.target.value)}/>
                <label htmlFor="sizeInput" className="input-label">Image size (e.g., 150);</label>
                <input type="text" id="sizeInput" value={qrSize} placeholder="Enter Image Size" onChange={(e)=>setQrSize(e.target.value)} />
                <button  className='Generate-btn' disabled={loading} onClick={Generate}>Generate</button>
                <button className='Download-btn'> Download</button>
            </div>
            <p className='footer'>Designed by LOKI</p>
        </div>
    );
};

export default QRCode
