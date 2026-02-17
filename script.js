document.addEventListener("DOMContentLoaded", function() {
    const fileInput = document.getElementById("file-input");
    const convertBtn = document.getElementById("convert-btn");
    const downloadBtn = document.getElementById("download-btn");
    const outputContainer = document.getElementById("output-container");
    let currentFileName = "document";

    fileInput.addEventListener("change", function() {
        const file = fileInput.files[0];
        if (file && file.name.toLowerCase().endsWith(".docx")) {
            convertBtn.disabled = false;
            downloadBtn.disabled = true; 
            outputContainer.style.display = "none";
        } else {
            convertBtn.disabled = true;
        }
    });

    
    convertBtn.addEventListener("click", function() {
        const file = fileInput.files[0];
        if (!file) {
            alert("Please select a Word (.docx) file first.");
            return;
        }
        
        currentFileName = file.name.replace(/\.[^/.]+$/, "");
        const reader = new FileReader();
        reader.onload = function(e) {
            const arrayBuffer = e.target.result;
           
            mammoth.convertToHtml({ arrayBuffer: arrayBuffer })
                .then(function(result) {
                    
                    outputContainer.innerHTML = result.value;
                    outputContainer.style.display = "block";
                    downloadBtn.disabled = false;
                })
                .catch(function(err) {
                    console.error(err);
                    alert("Error converting document: " + err.message);
                });
        };
        reader.onerror = function(err) {
            console.error(err);
            alert("Failed to read file: " + err);
        };
        reader.readAsArrayBuffer(file);
    });

    
    downloadBtn.addEventListener("click", function() {
        if (outputContainer.style.display !== "block" || !outputContainer.innerHTML.trim()) {
            alert("No converted content to download. Please convert the document first.");
            return;
        }
        
        const opt = {
            margin:       [10, 10, 10, 10],  
            filename:     currentFileName + ".pdf",
            html2canvas:  { scale: 2 },    
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        
        html2pdf().from(outputContainer).set(opt).save();
    });
});