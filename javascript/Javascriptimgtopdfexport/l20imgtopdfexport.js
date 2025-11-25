// UI 
let display = document.getElementById("display"),
    getfileinput = document.getElementById("fileinput");

let newimg = null;

getfileinput.addEventListener('change',function(e){
    // console.log("hello");

    // const file = e.target.files;
    const file = e.target.files[0];
    console.log(file);// File {name: 'upload.png', lastModified: 1752244383761, lastModifiedDate: Fri Jul 11 2025 21:03:03 GMT+0630 (Myanmar Time), webkitRelativePath: '', size: 49775, …}

    if(!file) return;

    const imgurl = URL.createObjectURL(file);// it creates a temporty object URL (eg:blob:http://....) stored in memory
    console.log(imgurl);// blob:http://127.0.0.1:5500/f289d480-ec85-4bd6-a9a3-1edb5ee53882

    // newimg = document.createElement('img');// Method 1 
    newimg = new Image();
    newimg.src = imgurl;

    newimg.onload = function(){
        URL.revokeObjectURL(imgurl);
    }

    console.log(newimg);

    display.src = imgurl;

});

function pdfloader(){

    // 1. Check image exists or not
    if(!newimg){
        window.alert("Please upload an image first!.")
    }

    console.log("pdf is working");

    // 2. Import package and instante 
    const { jsPDF } = window.jspdf;

    // Default export is a4 paper, portrait, using millimeters for units
    const pdfObj = new jsPDF({
        orientation: "landscape",// portrait
        unit: "mm",
    });

    // 3. Create canvas as image actual dimenstions 
    const canvas = document.createElement('canvas');
    canvas.width = newimg.naturalWidth;
    canvas.height = newimg.naturalHeight;

    console.log(canvas);// <canvas width="800" height="532"></canvas>

    // Method 1 ( width , height )
    // canvas.width = newimg.width;
    // canvas.height = newimg.height;

    // Method 2 ( naturalWidth , naturalHeight )
    // canvas.width = newimg.naturalWidth;
    // canvas.height = newimg.naturalHeight;

    // 4. Draw image on canvas 
    // drawing context 
    const ctx = canvas.getContext("2d");

    // ctx.drawImage(Image,dx,dy) , dx = destination x , dy = destination y 
    ctx.drawImage(newimg,0,0);
    // console.log(ctx);// CanvasRenderingContext2D {canvas: canvas, font: '10px sans-serif', textAlign: 'start', textBaseline: 'alphabetic', direction: 'ltr', …}

    // 5. Convert canvas to JPEG (Quality 0 to 1) 
    // const imgdata = canvas.toDataURL(format,quality); 
                                    // image.png , image.webp , image.jpeg
    const imgdata = canvas.toDataURL("image/JPEG",0.85);

    // 6. Download IMG to PDF 
    // pdfObj.addImage(Image,X-coordinate,Y-coordinate,Width,Height)
    pdfObj.addImage(imgdata, 10, 10, 100,80);
    pdfObj.save("newimg.pdf");
}

// console.log(window.jspdf);
// console.log(window.jspdf.jsPDF);

// Method 1 
// const jsObj = window.jspdf.jsPDF;
// console.log(jsObj);

// Method 2 ( Object Destructing ) 
// const { jsPDF } = window.jspdf;
// console.log(jsPDF);