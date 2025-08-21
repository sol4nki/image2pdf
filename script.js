const { jsPDF } = window.jspdf;

// import { jsPDF } from "jspdf";

const doc = new jsPDF();

let ss = []

function handleFiles(files){
    for (const file of files){
        if (!file.type.startsWith("image/")){
            alert("ONLY IMAGE FILES ARE ALLOWED!")
            return 0
        }
    }
    return 1
}

const upload = document.getElementById("upload")
const input = document.getElementById("hiddenUp")

upload.addEventListener("click", () => {
    input.click()
})

upload.addEventListener("drop", (e) =>{
    const dt = e.dataTransfer
    const files = dt.files
    handleFiles(files);
})

input.addEventListener("change", (event) =>{
    if (handleFiles(event.target.files)){
    ss = [...ss, ...Array.from(event.target.files)]
    console.log("file uploaded is ", ss)}
    // display()

}
)

let fileInput = document.getElementById("hiddenUp");
let displayDiv = document.getElementById("display"); 
let pageCount = 1;

fileInput.addEventListener("change", (event) => {
    const files = event.target.files;

    for (const file of files) {
        if (!file.type.startsWith("image/")) {
            alert("Only image files are allowed.");
            continue;
        }

        const reader = new FileReader();

        reader.onload = (e) => {
            const base64 = e.target.result;

            const card = document.createElement("div");
            card.id = "card";

            const pageLabel = document.createElement("p");
            pageLabel.textContent = `Page ${pageCount++}`;

            const container = document.createElement("div")
            container.id = "img-cont"

            const img = document.createElement("img");

            img.src = base64;
            img.draggable = false;

            card.appendChild(pageLabel);
            container.appendChild(img);
            card.appendChild(container)
            displayDiv.appendChild(card);
        };

        reader.readAsDataURL(file);
    }
});

// document.getElementById("export").addEventListener("click", () => {
//     for(const i of ss){
//         doc.addImage(i);
//     }

//     doc.save("assignment.pdf")
    
    
//     console.log("pressed export")
//     // convert(ss, sizes.A4).pipe(fs.createWriteStream('output.pdf'))
    
// })

document.getElementById("export").addEventListener("click", async () => {

    if (ss.length == 0){
        alert("BEFORE EXPORTING, UPLOAD IMAGES FIRST!!")
        return
    }

    const pw = doc.internal.pageSize.getWidth()
    const ph = doc.internal.pageSize.getHeight()

    for (let i = 0; i < ss.length; i++) {
    const file = ss[i]

    const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = (e) => reject(e)
        reader.readAsDataURL(file)
    })

    const img = await new Promise((resolve) => {
        const image = new Image();
        image.onload = () => resolve(image)
        image.src = base64
    })

    const format = base64.substring(
        base64.indexOf("/") + 1,
        base64.indexOf(";")
    ).toUpperCase()

    const mw = pw * 0.8
    const mh = ph * 0.8

    let iw = img.width
    let ih = img.height

    if (iw > mw) {
    const ratio = mw / iw
    iw = mw
    ih = ih * ratio
    }

    if (ih > mh) {
    const ratio = mh / ih
    ih = mh
    iw = iw * ratio
    }

    const x = (pw - iw) / 2
    const y = (ph - ih) / 2

    if (i > 0) doc.addPage()

    doc.addImage(base64, format, x, y, iw, ih, "", "SLOW")
    }
    var name = prompt("Enter file name:", "images2pdf") || "images2pdf"
    doc.save(name + ".pdf")
    console.log("pressed export")
})




